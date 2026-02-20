// src/api.js
export const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:8080";

export function pct(x) {
  const n = Number(x || 0);
  return `${(n * 100).toFixed(2)}%`;
}

export async function predictPlant({ plant, threshold, file }) {
  const fd = new FormData();
  fd.append("file", file);

  // cache buster to prevent “same result” from caching layers
  const url = `${API_BASE}/api/predict?plant=${encodeURIComponent(plant)}&threshold=${encodeURIComponent(
    threshold
  )}&_t=${Date.now()}`;

  const res = await fetch(url, {
    method: "POST",
    body: fd,
    cache: "no-store",
    headers: {
      // helps some proxies/browsers
      "Cache-Control": "no-cache, no-store, max-age=0",
      Pragma: "no-cache",
    },
  });

  const text = await res.text();
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error(`Bad JSON from server: ${text.slice(0, 200)}`);
  }

  if (!res.ok || data?.ok === false) {
    throw new Error(data?.error || `Request failed (${res.status})`);
  }
  return data;
}
