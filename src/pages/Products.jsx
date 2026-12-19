import { useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import {
  Filter,
  SearchStatus,
  ArrowRight2,
  ArrowLeft2,
  CloseCircle,
} from "iconsax-reactjs";
import productService from "../services/productService";
import useFetch from "../hooks/useFetchWithFallback";
import { useSite } from "../context/SiteSettingsContext";
import ProductCard from "../components/home/ProductCard";
import { toEnDigits } from "../utils/format";
import ui from "../data/ui";
const ORDERS = [
  ["-created_at", "جدیدترین"],
  ["price", "ارزان‌ترین"],
  ["-price", "گران‌ترین"],
];
const SIZE = 9;
const chip = (on) =>
  `rounded-full px-4 py-1.5 text-sm transition-colors active:translate-y-px ${on ? "bg-brand font-bold text-on-brand" : "bg-soft text-ink hover:text-brand"}`;
export default function Products() {
  const [sp, setSp] = useSearchParams(),
    { categories } = useSite(),
    [open, setOpen] = useState(false);
  const f = {
    q: sp.get("q") || "",
    category: sp.get("category") || "",
    sale: sp.get("sale") === "1",
    min: sp.get("min") || "",
    max: sp.get("max") || "",
    order: sp.get("order") || "-created_at",
    page: Math.max(1, Number(sp.get("page")) || 1),
  };
  const set = (patch) => {
    const n = new URLSearchParams(sp);
    Object.entries(patch).forEach(([k, v]) =>
      v === "" || v === false || v == null
        ? n.delete(k)
        : n.set(k, v === true ? "1" : v),
    );
    if (!("page" in patch)) n.delete("page");
    setSp(n);
  };
  const params = {
    search: f.q || undefined,
    category: f.category || undefined,
    has_discount: f.sale || undefined,
    min_price: f.min || undefined,
    max_price: f.max || undefined,
    ordering: f.order,
    page: f.page,
    page_size: SIZE,
  };
  const { data, loading, error } = useFetch(
    (s) => productService.list(params, s),
    { results: [], count: 0 },
    [sp.toString()],
  );
  const pages = Math.max(1, Math.ceil(data.count / SIZE)),
    cat = categories.find((c) => String(c.id) === f.category);
  const price = (e) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget),
      n = (k) => toEnDigits(d.get(k) || "").replace(/\D/g, "");
    set({ min: n("min"), max: n("max") });
  };
  const active = [
    f.q && ["جستجو: " + f.q, { q: "" }],
    cat && [cat.name, { category: "" }],
    f.sale && ["تخفیف‌دار", { sale: false }],
    (f.min || f.max) && ["بازه‌ی قیمت", { min: "", max: "" }],
  ].filter(Boolean);
  return (
    <div className="mx-auto max-w-[1180px] px-4 py-8 xl:px-0">
      <nav aria-label="مسیر صفحه" className="mb-2 text-xs text-ink">
        <Link to="/" className="hover:text-brand">
          خانه
        </Link>{" "}
        / محصولات
      </nav>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <h1 className="text-3xl font-black">
          {cat ? cat.name : "همه‌ی محصولات"}
        </h1>
        <p className="text-sm text-ink" aria-live="polite">
          {loading
            ? "در حال بارگذاری..."
            : `${data.count.toLocaleString("fa-IR")} محصول`}
        </p>
      </div>
      <div className="grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">
        <aside
          aria-label="فیلترها"
          className={`${open ? "block" : "hidden"} space-y-6 rounded-3xl border border-line bg-card p-5 lg:block lg:self-start`}
        >
          <div>
            <h2 className="mb-3 font-bold">دسته‌بندی</h2>
            <div className="flex flex-wrap gap-2">
              <button
                className={chip(!f.category)}
                onClick={() => set({ category: "" })}
              >
                همه
              </button>
              {categories.map((c) => (
                <button
                  key={c.id}
                  aria-pressed={String(c.id) === f.category}
                  className={chip(String(c.id) === f.category)}
                  onClick={() => set({ category: c.id })}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>
          <form onSubmit={price} key={f.min + f.max}>
            <h2 className="mb-3 font-bold">بازه‌ی قیمت (تومان)</h2>
            <div className="flex gap-2">
              {[
                ["min", "از"],
                ["max", "تا"],
              ].map(([k, l]) => (
                <input
                  key={k}
                  name={k}
                  inputMode="numeric"
                  maxLength={9}
                  defaultValue={f[k]}
                  placeholder={l}
                  aria-label={l}
                  className="w-full rounded-xl border border-line bg-surface p-2 text-center text-sm"
                />
              ))}
            </div>
            <button className="mt-3 w-full rounded-full bg-soft py-2 text-sm font-bold text-brand transition-colors hover:bg-brand hover:text-on-brand active:translate-y-px">
              اعمال
            </button>
          </form>
          <label className="flex cursor-pointer items-center justify-between font-bold">
            فقط تخفیف‌دار
            <input
              type="checkbox"
              checked={f.sale}
              onChange={(e) => set({ sale: e.target.checked })}
              className="size-5 accent-brand"
            />
          </label>
        </aside>
        <section aria-label="نتایج">
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <button
              className="flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm lg:hidden"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              <Filter size={18} />
              فیلترها
            </button>
            <label className="ms-auto flex items-center gap-2 text-sm text-ink">
              مرتب‌سازی
              <select
                value={f.order}
                onChange={(e) => set({ order: e.target.value })}
                className="rounded-full border border-line bg-card px-3 py-2 text-fg"
              >
                {ORDERS.map(([v, l]) => (
                  <option key={v} value={v}>
                    {l}
                  </option>
                ))}
              </select>
            </label>
          </div>
          {active.length > 0 && (
            <ul className="mb-5 flex flex-wrap gap-2">
              {active.map(([l, p]) => (
                <li key={l}>
                  <button
                    onClick={() => set(p)}
                    className="flex items-center gap-1 rounded-full bg-soft px-3 py-1 text-xs text-brand active:translate-y-px"
                  >
                    {l}
                    <CloseCircle size={16} />
                    <span className="sr-only">حذف فیلتر</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
          {error && (
            <p role="alert" className="py-16 text-center text-ink">
              {ui.error}
            </p>
          )}
          {!error && loading && (
            <ul
              className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
              aria-busy="true"
            >
              {Array.from({ length: 6 }, (_, i) => (
                <li
                  key={i}
                  className="h-72 animate-pulse rounded-2xl bg-soft"
                />
              ))}
            </ul>
          )}
          {!error && !loading && !data.results.length && (
            <div className="grid place-items-center gap-3 py-16 text-center text-ink">
              <SearchStatus size={48} variant="Bulk" className="text-brand" />
              <p>محصولی با این فیلترها پیدا نشد.</p>
              <button
                onClick={() => setSp({})}
                className="rounded-full bg-brand px-5 py-2 text-sm font-bold text-on-brand active:translate-y-px"
              >
                پاک کردن فیلترها
              </button>
            </div>
          )}
          {!error && !loading && data.results.length > 0 && (
            <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {data.results.map((p) => (
                <li key={p.id}>
                  <ProductCard p={p} wide />
                </li>
              ))}
            </ul>
          )}
          {pages > 1 && (
            <nav
              aria-label="صفحه‌بندی"
              className="mt-8 flex items-center justify-center gap-2"
            >
              <button
                disabled={f.page <= 1}
                aria-label="صفحه قبل"
                onClick={() => set({ page: f.page - 1 })}
                className="grid size-10 place-items-center rounded-full bg-soft disabled:opacity-40"
              >
                <ArrowRight2 size={18} />
              </button>
              {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  aria-current={n === f.page ? "page" : undefined}
                  onClick={() => set({ page: n })}
                  className={`size-10 rounded-full text-sm ${n === f.page ? "bg-brand font-bold text-on-brand" : "bg-soft text-ink"}`}
                >
                  {n.toLocaleString("fa-IR")}
                </button>
              ))}
              <button
                disabled={f.page >= pages}
                aria-label="صفحه بعد"
                onClick={() => set({ page: f.page + 1 })}
                className="grid size-10 place-items-center rounded-full bg-soft disabled:opacity-40"
              >
                <ArrowLeft2 size={18} />
              </button>
            </nav>
          )}
        </section>
      </div>
    </div>
  );
}
