
const API = import.meta.env.VITE_API_URL;

if (!API) {
  throw new Error("VITE_API_URL is not configured.");
}

export async function request(path, options = {}) {
  const token = localStorage.getItem("token");

  const headers = new Headers(options.headers);
  headers.set("Content-Type", "application/json");

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const res = await fetch(`${API}${path}`, {
    ...options,
    headers,
  });

  const body = res.status === 204
    ? null
    : await res.json().catch(() => null);

  if (!res.ok) {
    throw new Error(
      body?.message || `Request failed (${res.status})`
    );
  }

  return body;
}
