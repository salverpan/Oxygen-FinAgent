from __future__ import annotations

"""
SuperChart Control Bridge (backend half).

The frontend SuperChart instances report their live state here (symbol, interval,
indicators, Pine strategies + computed results, drawings, visible range, ...).
AI tools can read that state and enqueue commands (`chart_control`) which the
frontend command poller executes against the exact same chart instance the user
is looking at, then posts the result back. This keeps a single chart source of
truth and lets AI observe & operate everything the user does on the SuperChart.
"""

import threading
import time
import uuid
from typing import Any


class ChartBridge:
    def __init__(self) -> None:
        self._cond = threading.Condition(threading.RLock())
        self._states: dict[str, dict[str, Any]] = {}
        self._active_id: str = "main"
        self._pending: list[dict[str, Any]] = []
        self._results: dict[str, dict[str, Any]] = {}
        self._seq = 0

    # ------------------------------------------------------------------
    # State reporting (frontend -> backend)
    # ------------------------------------------------------------------
    def update_state(self, instance_id: str, state: dict[str, Any], active: bool = False) -> dict[str, Any]:
        iid = str(instance_id or "main").strip() or "main"
        now = int(time.time() * 1000)
        st = dict(state or {})
        st["instance_id"] = iid
        st["reported_at"] = now
        if st.get("alive") is False:
            with self._cond:
                self._states.pop(iid, None)
                if self._active_id == iid:
                    self._active_id = "main" if "main" in self._states else (next(iter(self._states), ""))
            return {"ok": True, "instance_id": iid}
        with self._cond:
            self._states[iid] = st
            if active:
                self._active_id = iid
            elif not self._active_id or (self._active_id not in self._states and not active):
                self._active_id = "main" if "main" in self._states else iid
            return {"ok": True, "instance_id": iid, "active_id": self._active_id}

    def _resolve_target(self, target: str = "") -> str:
        t = str(target or "active").strip()
        with self._cond:
            if t in ("", "active", "current"):
                if self._active_id and self._active_id in self._states:
                    return self._active_id
                if "main" in self._states:
                    return "main"
                return next(iter(self._states), "main")
            return t

    def snapshot(self, target: str = "active", include_all: bool = False) -> dict[str, Any]:
        t = str(target or "active").strip()
        with self._cond:
            active_id = self._active_id
            states_copy = {k: dict(v) for k, v in self._states.items()}
        if t == "all":
            return {
                "ok": True,
                "active_instance": active_id,
                "instances": [
                    {
                        "instance_id": k,
                        "active": k == active_id,
                        "symbol": v.get("symbol"),
                        "name": v.get("name"),
                        "secid": v.get("secid"),
                        "interval": v.get("interval"),
                        "indicator_count": len(v.get("indicators") or []),
                        "drawing_count": v.get("drawing_count", len(v.get("drawings") or [])),
                        "reported_at": v.get("reported_at"),
                    }
                    for k, v in states_copy.items()
                ],
            }
        iid = self._resolve_target(t)
        st = states_copy.get(iid)
        if st is None:
            return {
                "ok": False,
                "error": "SuperChart 尚未挂载或尚未上报状态。",
                "target": iid,
                "active_instance": active_id,
                "instances": list(states_copy.keys()),
            }
        out = {
            "ok": True,
            "instance_id": iid,
            "active_instance": active_id,
            "available_instances": list(states_copy.keys()),
        }
        out.update(st)
        if include_all:
            out["all_instances"] = list(states_copy.keys())
        return out

    def get_state(self, target: str = "active") -> dict[str, Any]:
        return self.snapshot(target)

    # ------------------------------------------------------------------
    # Command dispatch (AI tool -> frontend poller -> result)
    # ------------------------------------------------------------------
    def poll_commands(self) -> list[dict[str, Any]]:
        with self._cond:
            if not self._pending:
                return []
            items = self._pending
            self._pending = []
            return items

    def post_result(self, cmd_id: str, ok: bool, result: Any = None, error: str = "") -> dict[str, Any]:
        cid = str(cmd_id or "")
        with self._cond:
            self._results[cid] = {"ok": bool(ok), "result": result, "error": str(error or ""), "at": time.time()}
            # prune old results
            if len(self._results) > 240:
                cutoff = time.time() - 600.0
                for k in [k for k, v in self._results.items() if float(v.get("at") or 0) < cutoff]:
                    self._results.pop(k, None)
            self._cond.notify_all()
            return {"ok": True}

    def request(
        self,
        action: str,
        args: dict[str, Any] | None = None,
        target: str = "active",
        timeout: float = 6.0,
    ) -> dict[str, Any]:
        act = str(action or "").strip()
        if not act:
            return {"ok": False, "error": "缺少 action"}
        iid = self._resolve_target(target)
        with self._cond:
            if iid not in self._states and iid != "main":
                return {
                    "ok": False,
                    "error": f"SuperChart 实例 {iid} 未连接；可用实例：{list(self._states.keys())}",
                    "instance_id": iid,
                }
            self._seq += 1
            cid = f"cmd_{int(time.time() * 1000)}_{self._seq}_{uuid.uuid4().hex[:6]}"
            cmd = {
                "id": cid,
                "action": act,
                "args": args if isinstance(args, dict) else {},
                "instance_id": iid,
                "created_at": time.time(),
            }
            self._pending.append(cmd)
            self._cond.notify_all()
            deadline = time.time() + max(0.2, float(timeout or 6.0))
            while cid not in self._results:
                rem = deadline - time.time()
                if rem <= 0:
                    # remove undelivered command if still pending
                    self._pending = [c for c in self._pending if c.get("id") != cid]
                    return {
                        "ok": False,
                        "error": f"SuperChart 操作超时（action={act}, instance={iid}）。",
                        "instance_id": iid,
                        "action": act,
                    }
                self._cond.wait(rem)
            res = self._results.pop(cid)
            out = dict(res)
            out["instance_id"] = iid
            out["action"] = act
            return out


BRIDGE = ChartBridge()
