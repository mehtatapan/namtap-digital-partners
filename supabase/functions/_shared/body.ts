/** Enforce the byte limit even when there is no Content-Length header. */
export async function limitedText(req: Request, limit: number): Promise<string | null> {
  if (Number(req.headers.get("content-length")) > limit) return null;
  const reader = req.body?.getReader();
  if (!reader) return "";
  const decoder = new TextDecoder();
  let total = 0, value = "";
  while (true) {
    const part = await reader.read();
    if (part.done) return value + decoder.decode();
    total += part.value.byteLength;
    if (total > limit) {
      await reader.cancel();
      return null;
    }
    value += decoder.decode(part.value, { stream: true });
  }
}
