import { NextRequest } from "next/server";
import { getSiteUrl } from "@/lib/env";

const buckets = new Map<string, { count: number; expiresAt: number }>();

export function assertSameOrigin(request: NextRequest) {
  const origin = request.headers.get("origin");
  const allowed = new URL(getSiteUrl()).origin;

  if (origin && origin !== allowed && !origin.startsWith("http://localhost:")) {
    return false;
  }

  return true;
}

export function rateLimit(request: NextRequest, key: string, limit = 10, windowMs = 60_000) {
  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() || "unknown";
  const bucketKey = `${key}:${ip}`;
  const now = Date.now();
  const bucket = buckets.get(bucketKey);

  if (!bucket || bucket.expiresAt < now) {
    buckets.set(bucketKey, { count: 1, expiresAt: now + windowMs });
    return { ok: true, remaining: limit - 1 };
  }

  if (bucket.count >= limit) {
    return { ok: false, remaining: 0 };
  }

  bucket.count += 1;
  return { ok: true, remaining: limit - bucket.count };
}

export function jsonHeaders() {
  return {
    "Content-Type": "application/json",
    "Cache-Control": "no-store"
  };
}
