import time
from collections import defaultdict, deque
from threading import Lock

from fastapi import HTTPException, Request


class RateLimiter:
    """Best-effort per-IP limiter. State is per process, so on serverless it only
    slows bursts on a warm instance; Supabase Auth limits and CAPTCHA remain the backstop."""

    def __init__(self, limit: int, window_seconds: int):
        self.limit = limit
        self.window = window_seconds
        self.hits: dict[str, deque] = defaultdict(deque)
        self.lock = Lock()

    def __call__(self, request: Request) -> None:
        forwarded = request.headers.get("x-forwarded-for", "")
        ip = forwarded.split(",")[0].strip() or (request.client.host if request.client else "unknown")
        now = time.monotonic()
        with self.lock:
            hits = self.hits[ip]
            while hits and now - hits[0] > self.window:
                hits.popleft()
            if len(hits) >= self.limit:
                raise HTTPException(429, "Too many attempts. Please wait a few minutes and try again.")
            hits.append(now)
            if len(self.hits) > 10000:
                for key in [k for k, v in self.hits.items() if not v or now - v[-1] > self.window]:
                    del self.hits[key]


auth_rate_limit = RateLimiter(limit=10, window_seconds=300)
