export function turnstileResponse(options: {
  success: boolean;
  hostname?: string;
  action?: string;
}) {
  return new Response(
    JSON.stringify({
      success: options.success,
      hostname: options.hostname,
      action: options.action,
    }),
    { status: 200, headers: { "content-type": "application/json" } },
  );
}
