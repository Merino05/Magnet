import { API_ORIGIN } from "../config/env";
export function mediaUrl(p) {
  if (!p) return null;
  if (/^(https?:|data:|blob:)/i.test(p)) return p;
  // مسیر مطلق دیگر (مثل /src/assets/... یا /assets/... از Vite) مدیای جنگو نیست
  if (p.startsWith("/") && !p.startsWith("/media/")) return p;
  const path = p.replace(/^\/+/, "");
  return `${API_ORIGIN}/${path.startsWith("media/") ? path : `media/${path}`}`;
}
const camel = (k) => k.replace(/_([a-z0-9])/g, (_, c) => c.toUpperCase());
const MEDIA = /(image|imageUrl|logo|avatar|thumbnail)$/i;
export function adapt(v) {
  if (Array.isArray(v)) return v.map(adapt);
  if (!v || typeof v !== "object") return v;
  return Object.fromEntries(
    Object.entries(v).map(([k, x]) => {
      const key = camel(k);
      return [
        key,
        MEDIA.test(key) && typeof x === "string" ? mediaUrl(x) : adapt(x),
      ];
    }),
  );
}
export function toPage(d) {
  const list = Array.isArray(d) ? d : d?.results || [];
  return {
    count: d?.count ?? list.length,
    next: d?.next ?? null,
    previous: d?.previous ?? null,
    results: adapt(list),
  };
}
