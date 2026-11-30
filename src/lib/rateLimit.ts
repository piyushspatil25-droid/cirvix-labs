interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_REQUESTS = 5;

const store = new Map<string, RateLimitEntry>();

/**
 * Simple in-memory IP rate limiter for the contact route handler.
 * For multi-instance serverless deployments, back this with Redis/Upstash.
 */
export function checkRateLimit(identifier: string): {
  allowed: boolean;
  retryAfterSeconds: number;
} {
  const now = Date.now();
  const existing = store.get(identifier);

  // Opportunistic cleanup to prevent unbounded memory growth
  if (store.size > 1000) {
    for (const [key, entry] of store.entries()) {
      if (entry.resetAt <= now) {
        store.delete(key);
      }
    }
  }

  if (!existing || existing.resetAt <= now) {
    store.set(identifier, { count: 1, resetAt: now + WINDOW_MS });
    return { allowed: true, retryAfterSeconds: 0 };
  }

  if (existing.count >= MAX_REQUESTS) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  }

  existing.count += 1;
  store.set(identifier, existing);
  return { allowed: true, retryAfterSeconds: 0 };
}
