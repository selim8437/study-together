export async function sendRequest<T = any>(
  path: string,
  method: "GET" | "POST" = "POST",
  body?: any,
  headers: Record<string, string> = { "Content-Type": "application/json" }
): Promise<T> {
  try {
    const res = await fetch(path, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });

    if (!res.ok) {
      throw new Error(`Request failed with status ${res.status}`);
    }

    return await res.json();
  } catch (err) {
    console.error("API request error:", err);
    // Always return a standard error object
    return { error: "Could not reach server" } as any;
  }
}
