import { createHash } from "crypto";

/**
 * Lightweight in-memory IP rate limiter and duplicate-submission guard.
 * Uses hashed keys so visitor email addresses and form contents are never stored in memory.
 */

const WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 5;
const DEDUP_WINDOW_MS = 15 * 1000; // 15 seconds for accidental double-POSTs
const MAX_STORE_ENTRIES = 1000;

const ipWindowStore = new Map<string, number[]>();
const recentSubmissionStore = new Map<string, number>();

function hashKey(raw: string): string {
  return createHash("sha256").update(raw).digest("hex");
}

function pruneOldEntries(now: number): void {
  if (ipWindowStore.size > MAX_STORE_ENTRIES) {
    for (const [key, timestamps] of ipWindowStore) {
      const fresh = timestamps.filter((ts) => now - ts < WINDOW_MS);
      if (fresh.length === 0) ipWindowStore.delete(key);
      else ipWindowStore.set(key, fresh);
    }
  }
  if (recentSubmissionStore.size > MAX_STORE_ENTRIES) {
    for (const [key, expiresAt] of recentSubmissionStore) {
      if (expiresAt <= now) recentSubmissionStore.delete(key);
    }
  }
}

export function extractClientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "local";
}

export function checkRateLimit(
  namespace: string,
  clientIp: string,
): { allowed: true } | { allowed: false; retryAfterSeconds: number } {
  const now = Date.now();
  pruneOldEntries(now);

  const key = hashKey(`${namespace}:${clientIp}`);
  const existing = (ipWindowStore.get(key) ?? []).filter((ts) => now - ts < WINDOW_MS);

  if (existing.length >= MAX_REQUESTS_PER_WINDOW) {
    const oldest = existing[0] ?? now;
    const retryAfterSeconds = Math.max(1, Math.ceil((WINDOW_MS - (now - oldest)) / 1000));
    ipWindowStore.set(key, existing);
    return { allowed: false, retryAfterSeconds };
  }

  existing.push(now);
  ipWindowStore.set(key, existing);
  return { allowed: true };
}

export function isDuplicateSubmission(
  namespace: string,
  fingerprintParts: string[],
): boolean {
  const now = Date.now();
  pruneOldEntries(now);

  const key = hashKey(`${namespace}:${fingerprintParts.join("|")}`);
  const expiresAt = recentSubmissionStore.get(key);
  if (expiresAt && expiresAt > now) {
    return true;
  }

  recentSubmissionStore.set(key, now + DEDUP_WINDOW_MS);
  return false;
}
