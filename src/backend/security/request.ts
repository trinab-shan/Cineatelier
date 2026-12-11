import type { NextRequest } from "next/server";

export const APPLICATION_JSON_LIMIT_BYTES = 32 * 1024;
export const CONTACT_JSON_LIMIT_BYTES = 16 * 1024;

export class UnsupportedMediaTypeError extends Error {}
export class PayloadTooLargeError extends Error {}
export class MalformedJsonError extends Error {}

export async function readJsonBody(
  request: NextRequest,
  limitBytes: number,
): Promise<unknown> {
  const contentType = request.headers.get("content-type")?.split(";", 1)[0].trim().toLowerCase();
  if (contentType !== "application/json") {
    throw new UnsupportedMediaTypeError();
  }

  const contentLength = request.headers.get("content-length");
  if (contentLength) {
    const declaredLength = Number(contentLength);
    if (Number.isFinite(declaredLength) && declaredLength > limitBytes) {
      throw new PayloadTooLargeError();
    }
  }

  if (!request.body) {
    throw new MalformedJsonError();
  }

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let receivedBytes = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      receivedBytes += value.byteLength;
      if (receivedBytes > limitBytes) {
        throw new PayloadTooLargeError();
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  if (receivedBytes === 0) throw new MalformedJsonError();

  const bodyBytes = new Uint8Array(receivedBytes);
  let offset = 0;
  for (const chunk of chunks) {
    bodyBytes.set(chunk, offset);
    offset += chunk.byteLength;
  }

  let text: string;
  try {
    text = new TextDecoder("utf-8", { fatal: true }).decode(bodyBytes);
  } catch {
    throw new MalformedJsonError();
  }

  try {
    return JSON.parse(text);
  } catch {
    throw new MalformedJsonError();
  }
}
