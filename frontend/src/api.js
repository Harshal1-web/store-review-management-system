const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:4000/api";

export const setToken = token => localStorage.setItem('token', token);
export const getToken = () => localStorage.getItem('token');

export async function jsonFetch(path, options = {}) {
  const token = getToken();

  const headers = {
    'Content-Type':'application/json',
    ...(options.headers || {})
  };

  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers
  });

  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'API error');

  return json;
}
