from __future__ import annotations

import json
import os
import threading

import activation as activation_mod
import providers as prov_mod
import embed as embed_mod
import api_tool as api_mod
import web_search_tool as web_search_mod

_CONFIG_LOCK = threading.RLock()

DEFAULT_CONFIG = {
    "base_url": "https://api.deepseek.com",
    "api_key": "",
    "model": "deepseek-flash",
    "provider_id": "deepseek",
    "effort": "high",
    "temperature": 0.1,
    "top_k": 8,
    "max_tokens": 0,
    "paddle_token": "",
    "providers": [],
    "embed_providers": [],
    "embed_provider_id": "qwen",
    "embed_model": "text-embedding-v3",
    "embed_use": False,
    "embed_running": False,
    "shell": True,
    "browser": True,
    "api_call": True,
    "web_search": True,
    "web_search_mode": "auto",
    "web_search_read_url": True,
    "web_search_count": 8,
    "web_search_base_url": "",
    "web_search_api_key": "",
    "search_provider_id": "deepseek",
    "search_providers": [],
    "api_connectors": [],
    "pdf_ocr_mode": "smart",
    "batch_concurrency": 3,
    "batch_fast_meta": False,
    "browser_download_mode": "sandbox",
    "auto_clean_temp": True,
    "ui_density": "default",
    "ui_theme": "light",
    "ui_language": "",
    "default_tab": "ask",
    "followup_mode": "steer",
    "news_enabled": True,
    "news_auto_translate": True,
    "news_refresh_minutes": 15,
    "news_llm_provider_id": "",
    "news_llm_model": "",
    "news_rsshub_base": "https://rsshub.app",
    "news_glossary": [],
    "news_dedup_window_hours": 72,
    "news_dedup_sem_threshold": 0.86,
    "news_dedup_xlang_threshold": 0.83,
    "dashboard_layout": None,
    "market_layout": None,
    "market_proxy": "",
    "market_source_mode": "auto",
    "quant_auto_sync": True,
    "quant_auto_sync_cn_time": "16:30",
    "quant_auto_sync_us_time": "06:30",
    "quant_auto_sync_scopes": ["cn_all", "cn_fundamentals", "etf_pool", "hk_stocks", "us_stocks", "us_etf", "global"],
    "quant_default_years": 10,
    "activation_url": "",
    "activation_code": "",
    "activation_meta": {},
}


class Config:
    def __init__(self, path: str):
        self.path = path
        self.data = dict(DEFAULT_CONFIG)
        self.load()

    def load(self) -> None:
        with _CONFIG_LOCK:
            try:
                with open(self.path, encoding="utf-8") as f:
                    self.data.update(json.load(f))
            except (OSError, ValueError):
                pass
            prov_mod.migrate(self.data)
            embed_mod.migrate(self.data)
            api_mod.migrate(self.data)
            web_search_mod.migrate(self.data)

    def save(self) -> None:
        with _CONFIG_LOCK:
            prov_mod.migrate(self.data)
            embed_mod.migrate(self.data)
            api_mod.migrate(self.data)
            web_search_mod.migrate(self.data)
            ch = prov_mod.find(self.data, self.data.get("provider_id"))
            if ch:
                self.data["base_url"] = ch.get("base_url") or self.data.get("base_url")
                self.data["api_key"] = ch.get("api_key") or ""
            os.makedirs(os.path.dirname(self.path) or ".", exist_ok=True)
            to_write = (
                activation_mod.sanitize_for_disk(self.data)
                if activation_mod.is_active(self.data)
                else self.data
            )
            tmp_path = f"{self.path}.tmp.{os.getpid()}.{threading.get_ident()}"
            with open(tmp_path, "w", encoding="utf-8") as f:
                json.dump(to_write, f, ensure_ascii=False, indent=2)
            os.replace(tmp_path, self.path)

    @property
    def enabled(self) -> bool:
        return prov_mod.any_key(self.data)
