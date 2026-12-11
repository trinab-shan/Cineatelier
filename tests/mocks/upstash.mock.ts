export function upstashAllowed(count = 1, ttl = 60_000) {
  const payload = [{ result: count }, { result: 1 }, { result: ttl }];
  return new Response(JSON.stringify(payload), {
    status: 200,
    headers: { "content-type": "application/json" },
  });
}

export function upstashExceeded(count = 11, ttl = 30_000) {
  return upstashAllowed(count, ttl);
}

export function upstashFailure() {
  return new Response(JSON.stringify({ error: "provider unavailable" }), { status: 503 });
}
