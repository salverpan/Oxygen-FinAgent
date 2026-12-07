from __future__ import annotations

"""
Resilient Circuit Breaker, Token-Bucket Rate Limiter & Health Telemetry.

Inspired by ZhuLinsen/daily_stock_analysis's circuit-breaker & graceful failover design:
- Tracks consecutive failures, HTTP 429 rate-limits, and timeouts per data provider.
- Automatically opens the circuit for a configurable cooldown window so slow/blocked free
  APIs stop dragging down dashboards and sync jobs.
- Enters HALF_OPEN after cooldown to automatically probe and recover once the upstream heals.
"""

import threading
import time
from dataclasses import dataclass
from typing import Any


@dataclass
class ProviderStats:
    name: str
    state: str = "closed"  # closed | open | half_open
    calls: int = 0
    successes: int = 0
    failures: int = 0
    consecutive_failures: int = 0
    rate_limit_hits: int = 0
    total_latency_ms: float = 0.0
    last_error: str = ""
    last_success_at: float = 0.0
    last_failure_at: float = 0.0
    cooldown_until: float = 0.0


class RateLimiter:
    """Thread-safe minimum-interval rate limiter per provider."""

    def __init__(self, min_interval_sec: float = 0.0):
        self.min_interval = max(0.0, float(min_interval_sec or 0.0))
        self._lock = threading.Lock()
        self._next_allowed = 0.0

    def acquire(self) -> None:
        if self.min_interval <= 0:
            return
        with self._lock:
            now = time.monotonic()
            if now < self._next_allowed:
                wait = self._next_allowed - now
                self._next_allowed = self._next_allowed + self.min_interval
            else:
                wait = 0.0
                self._next_allowed = now + self.min_interval
        if wait > 0:
            time.sleep(min(wait, 5.0))


class CircuitBreaker:
    """Per-provider circuit breaker with exponential backoff cooldown."""

    def __init__(
        self,
        failure_threshold: int = 3,
        base_cooldown_sec: float = 90.0,
        max_cooldown_sec: float = 900.0,
    ):
        self.failure_threshold = max(1, int(failure_threshold))
        self.base_cooldown_sec = max(5.0, float(base_cooldown_sec))
        self.max_cooldown_sec = max(self.base_cooldown_sec, float(max_cooldown_sec))
        self._lock = threading.RLock()
        self._stats: dict[str, ProviderStats] = {}
        self._limiters: dict[str, RateLimiter] = {}

    def _get(self, provider: str) -> ProviderStats:
        st = self._stats.get(provider)
        if st is None:
            st = ProviderStats(name=provider)
            self._stats[provider] = st
        return st

    def configure_rate_limit(self, provider: str, min_interval_sec: float) -> None:
        with self._lock:
            self._limiters[provider] = RateLimiter(min_interval_sec)

    def acquire_rate_limit(self, provider: str) -> None:
        lim = self._limiters.get(provider)
        if lim is not None:
            lim.acquire()

    def allow_request(self, provider: str) -> bool:
        now = time.time()
        with self._lock:
            st = self._get(provider)
            if st.state == "open":
                if now >= st.cooldown_until:
                    st.state = "half_open"
                    return True
                return False
            return True

    def record_success(self, provider: str, latency_ms: float = 0.0) -> None:
        now = time.time()
        with self._lock:
            st = self._get(provider)
            st.calls += 1
            st.successes += 1
            st.consecutive_failures = 0
            st.state = "closed"
            st.cooldown_until = 0.0
            st.last_success_at = now
            st.last_error = ""
            st.total_latency_ms += max(0.0, float(latency_ms))

    def record_failure(self, provider: str, error: str = "", *, rate_limited: bool = False, latency_ms: float = 0.0) -> None:
        now = time.time()
        err_str = str(error or "")[:240]
        is_rl = rate_limited or ("429" in err_str) or ("rate limit" in err_str.lower()) or ("too many requests" in err_str.lower())
        with self._lock:
            st = self._get(provider)
            st.calls += 1
            st.failures += 1
            st.consecutive_failures += 1
            st.last_failure_at = now
            st.last_error = err_str
            st.total_latency_ms += max(0.0, float(latency_ms))
            if is_rl:
                st.rate_limit_hits += 1
            if is_rl or st.state == "half_open" or st.consecutive_failures >= self.failure_threshold:
                # Exponential backoff bounded by max_cooldown_sec
                exp = max(0, st.consecutive_failures - self.failure_threshold)
                mult = 2.0 if is_rl else 1.0
                cool = min(self.max_cooldown_sec, self.base_cooldown_sec * mult * (1.6 ** min(exp, 5)))
                st.state = "open"
                st.cooldown_until = now + cool

    def reset(self, provider: str = "") -> None:
        with self._lock:
            if provider:
                if provider in self._stats:
                    self._stats[provider] = ProviderStats(name=provider)
            else:
                self._stats.clear()

    def snapshot(self, provider: str = "") -> dict[str, Any]:
        now = time.time()
        with self._lock:
            items = [self._stats[provider]] if (provider and provider in self._stats) else list(self._stats.values())
            out = {}
            for st in items:
                eff_state = "half_open" if (st.state == "open" and now >= st.cooldown_until) else st.state
                out[st.name] = {
                    "state": eff_state,
                    "calls": st.calls,
                    "successes": st.successes,
                    "failures": st.failures,
                    "consecutive_failures": st.consecutive_failures,
                    "rate_limit_hits": st.rate_limit_hits,
                    "avg_latency_ms": round(st.total_latency_ms / st.calls, 1) if st.calls else 0.0,
                    "cooldown_remaining_sec": max(0, int(st.cooldown_until - now)) if eff_state == "open" else 0,
                    "last_error": st.last_error,
                    "last_success_at": int(st.last_success_at),
                    "last_failure_at": int(st.last_failure_at),
                }
            return out
