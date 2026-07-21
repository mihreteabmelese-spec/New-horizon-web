export async function fetchWithTimeout(input: RequestInfo, init?: RequestInit, timeout = 8000): Promise<Response> {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeout);
  try {
    const response = await fetch(input, { ...(init || {}), signal: controller.signal });
    return response;
  } finally {
    clearTimeout(id);
  }
}
