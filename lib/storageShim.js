"use client";

async function call(method, params) {
  const qs = new URLSearchParams();
  if (params.key) qs.set("key", params.key);
  if (params.shared) qs.set("shared", "true");
  if (params.list !== undefined) qs.set("list", params.list || "");

  const url = "/api/storage" + (method === "POST" ? "" : `?${qs.toString()}`);
  const res = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: method === "POST" ? JSON.stringify(params) : undefined,
  });
  if (!res.ok) throw new Error(`storage ${method} failed: ${res.status}`);
  return res.json();
}

export function installStorageShim() {
  if (typeof window === "undefined") return;
  window.storage = {
    get: (key, shared = false) => call("GET", { key, shared }),
    set: (key, value, shared = false) => call("POST", { key, value, shared }),
    delete: (key, shared = false) =>
      call("DELETE", { key, shared: shared ? "true" : "" }).then((r) => r),
    list: (prefix = "", shared = false) => call("GET", { list: prefix, shared }),
  };
}
