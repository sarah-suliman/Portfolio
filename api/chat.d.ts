export default function chat(
  request: { method?: string; body: unknown },
  response: { status(code: number): { json(body: unknown): unknown } },
): Promise<unknown>
