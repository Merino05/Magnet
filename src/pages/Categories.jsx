import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  SearchNormal1,
  ArrowLeft,
  CloseCircle,
  Flash,
} from "iconsax-reactjs";
import { useSite } from "../context/SiteSettingsContext";
import productService from "../services/productService";
import useFetch from "../hooks/useFetchWithFallback";
import { CatIcon } from "../components/layout/MegaMenu";
import ShoeArt from "../components/home/ShoeArt";
import LoadingSkeleton from "../components/common/LoadingSkeleton";
import { formatPrice } from "../utils/format";
import manImg from "../assets/images1.jpg";
import womanImg from "../assets/images3.jpg";
import kidImg from "../assets/blog_shoe_craftsmanship_1797235971014.jpg";
import sportImg from "../assets/images.jpg";
import accImg from "../assets/Footwear.avif";

const FALLBACK_IMAGES = {
  man: manImg,
  woman: womanImg,
  kid: kidImg,
  sport: sportImg,
  bag: accImg,
};

const fa = (n) => n.toLocaleString("fa-IR");

export default function Categories() {
  const { categories, loading } = useSite();
  const [activeId, setActiveId] = useState(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!activeId && categories.length > 0) {
      setActiveId(categories[0].id);
    }
  }, [categories, activeId]);

  const activeCat =
    categories.find((c) => c.id === activeId) || categories[0] || null;

  const catProducts = useFetch(
    (s) =>
      activeCat
        ? productService.list({ category: activeCat.id, page_size: 6 }, s)
        : Promise.resolve({ results: [] }),
    { results: [] },
    [activeCat?.id],
  );

  // جستجوی سریع روی همه دسته‌ها و زیرمجموعه‌ها
  const searchResults = useMemo(() => {
    const q = query.trim();
    if (!q) return [];
    return categories
      .map((c) => {
        const catMatch = c.name.includes(q);
        const groups = (c.groups || [])
          .map((g) => ({
            ...g,
            items:
              catMatch || g.title.includes(q)
                ? g.items
                : g.items.filter((i) => i.includes(q)),
          }))
          .filter((g) => g.items.length > 0);
        return { ...c, groups };
      })
      .filter((c) => c.name.includes(q) || c.groups.length > 0);
  }, [categories, query]);

  if (loading && !categories.length) return <LoadingSkeleton rows={4} />;

  const getImage = (c) =>
    c.imageUrl || c.image || c.thumbnail || FALLBACK_IMAGES[c.icon] || accImg;

  return (
    <div className="mx-auto max-w-[1180px] space-y-6 px-3 py-5 pb-28 sm:px-4 lg:py-8 lg:pb-14 xl:px-0">
      {/* هدر و جستجوی سریع */}
      <header className="flex flex-col gap-4 border-b border-line pb-5 md:flex-row md:items-end md:justify-between">
        <div>
          <nav aria-label="مسیر صفحه" className="mb-1.5 text-xs text-ink">
            <Link to="/" className="hover:text-brand">
              خانه
            </Link>{" "}
            / دسته‌بندی‌ها
          </nav>
          <h1 className="text-xl font-black sm:text-2xl md:text-3xl">
            دسته‌بندی محصولات
          </h1>
        </div>

        <label className="flex h-10 w-full items-center gap-2 rounded-full border border-line bg-surface px-4 transition-colors focus-within:border-brand md:w-80">
          <SearchNormal1 size={17} className="shrink-0 text-ink" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="جستجو در دسته‌ها (کتانی، بوت، آکسفورد...)"
            aria-label="جستجو در دسته‌بندی‌ها"
            className="w-full bg-transparent text-xs outline-none focus-visible:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="پاک کردن"
              className="text-ink hover:text-button"
            >
              <CloseCircle size={16} />
            </button>
          )}
        </label>
      </header>

      {/* نتایج جستجو */}
      {query.trim() ? (
        <section aria-label="نتایج جستجو" className="space-y-6">
          {searchResults.length === 0 ? (
            <p className="py-14 text-center text-sm text-ink">
              مدل یا دسته‌ای با عبارت «{query.trim()}» پیدا نشد.
            </p>
          ) : (
            searchResults.map((c) => (
              <div
                key={c.id}
                className="space-y-3 border-b border-line pb-5 last:border-none"
              >
                <div className="flex items-center justify-between">
                  <Link
                    to={`/products?category=${c.id}`}
                    className="flex items-center gap-2 text-sm font-black text-fg hover:text-brand sm:text-base"
                  >
                    <img
                      src={getImage(c)}
                      alt={c.name}
                      className="size-8 rounded-full object-cover"
                    />
                    {c.name}
                  </Link>
                  <Link
                    to={`/products?category=${c.id}`}
                    className="text-xs font-bold text-brand hover:underline"
                  >
                    مشاهده همه
                  </Link>
                </div>

                <div className="flex flex-wrap gap-2">
                  {c.groups.flatMap((g) =>
                    g.items.map((item) => (
                      <Link
                        key={`${g.title}-${item}`}
                        to={`/products?category=${c.id}&q=${encodeURIComponent(item)}`}
                        className="rounded-full border border-line px-3.5 py-1.5 text-xs font-medium text-fg transition-colors hover:border-brand hover:text-brand"
                      >
                        <span className="text-ink">{g.title}: </span>
                        {item}
                      </Link>
                    )),
                  )}
                </div>
              </div>
            ))
          )}
        </section>
      ) : (
        /* ساختار دو ستونه کنار هم در موبایل و دسکتاپ */
        <div className="grid grid-cols-[88px_minmax(0,1fr)] items-start gap-3 sm:grid-cols-[148px_minmax(0,1fr)] sm:gap-6 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-8">
          {/* ستون راست: لیست ثابت دسته‌بندی‌ها بدون باکس پس‌زمینه */}
          <aside
            aria-label="فهرست دسته‌بندی‌ها"
            className="sticky top-20 self-start border-l border-line pl-2 sm:pl-4 lg:top-32 lg:pl-6"
          >
            <ul className="space-y-3 sm:space-y-2.5">
              {categories.map((c) => {
                const active = activeCat?.id === c.id;
                const count = (c.groups || []).reduce(
                  (n, g) => n + g.items.length,
                  0,
                );
                return (
                  <li key={c.id}>
                    <button
                      type="button"
                      aria-current={active ? "true" : undefined}
                      onClick={() => setActiveId(c.id)}
                      className="group relative flex w-full flex-col items-center gap-1.5 py-1.5 text-center transition-opacity lg:flex-row lg:gap-3.5 lg:py-2 lg:text-right"
                    >
                      {/* خط نشانگر دسته فعال در لبه ستون */}
                      <span
                        aria-hidden="true"
                        className={`absolute top-1/2 -left-2 h-8 w-1 -translate-y-1/2 rounded-full transition-all sm:-left-4 lg:-left-6 ${
                          active
                            ? "bg-brand opacity-100"
                            : "bg-transparent opacity-0"
                        }`}
                      />

                      <span
                        className={`size-14 shrink-0 overflow-hidden rounded-2xl transition-all duration-300 sm:size-16 lg:size-12 lg:rounded-xl ${
                          active
                            ? "ring-2 ring-brand ring-offset-2 ring-offset-surface scale-105"
                            : "opacity-75 group-hover:opacity-100"
                        }`}
                      >
                        <img
                          src={getImage(c)}
                          alt=""
                          className="size-full object-cover"
                        />
                      </span>

                      <span className="min-w-0 flex-1">
                        <span
                          className={`block truncate text-xs transition-colors sm:text-sm ${
                            active
                              ? "font-black text-brand"
                              : "font-medium text-ink group-hover:text-fg"
                          }`}
                        >
                          {c.name}
                        </span>
                        <span className="hidden text-[11px] text-ink lg:block">
                          {fa(count)} مدل
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </aside>

          {/* ستون چپ: زیرمجموعه‌ها و محصولات دسته انتخاب‌شده دقیقاً کنار دسته‌ها */}
          {activeCat && (
            <section
              key={activeCat.id}
              aria-labelledby="active-cat-h"
              className="min-w-0 space-y-6"
            >
              {/* بنر تصویری دسته انتخاب‌شده */}
              <div className="group relative h-36 overflow-hidden rounded-2xl sm:h-44 lg:h-52 lg:rounded-3xl">
                <img
                  src={getImage(activeCat)}
                  alt={activeCat.name}
                  className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-linear-to-l from-[#18181c]/85 via-[#3d3276]/45 to-transparent"
                />
                <div className="absolute inset-0 flex flex-col justify-between p-4 text-white sm:p-6">
                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] backdrop-blur-sm">
                    <CatIcon name={activeCat.icon} size={14} variant="Bold" />
                    کالکشن {activeCat.name}
                  </span>

                  <div className="flex flex-wrap items-end justify-between gap-3">
                    <h2
                      id="active-cat-h"
                      className="text-lg font-black sm:text-2xl"
                    >
                      {activeCat.name}
                    </h2>
                    <Link
                      to={`/products?category=${activeCat.id}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-button px-3.5 py-1.5 text-[11px] font-bold text-white transition-transform hover:scale-105 sm:px-4 sm:py-2 sm:text-xs"
                    >
                      مشاهده همه
                      <ArrowLeft size={14} />
                    </Link>
                  </div>
                </div>
              </div>

              {/* گروه‌ها و زیرمجموعه‌ها به‌صورت باز و لمسی */}
              {activeCat.groups?.length > 0 && (
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {activeCat.groups.map((g) => (
                    <div key={g.title} className="space-y-2.5">
                      <h3 className="flex items-center gap-2 text-xs font-black text-brand sm:text-sm">
                        <span className="size-1.5 rounded-full bg-button" />
                        {g.title}
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {g.items.map((item) => (
                          <Link
                            key={item}
                            to={`/products?category=${activeCat.id}&q=${encodeURIComponent(item)}`}
                            className="rounded-full border border-line px-3 py-1.5 text-xs font-medium text-fg transition-colors hover:border-brand hover:bg-brand hover:text-white active:translate-y-px"
                          >
                            {item}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* محصولات منتخب همین دسته */}
              {/* {catProducts.data.results.length > 0 && (
                <div className="border-t border-line pt-5">
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="flex items-center gap-1.5 text-xs font-black sm:text-sm">
                      <Flash
                        size={17}
                        variant="Bulk"
                        className="text-brand"
                      />
                      منتخب {activeCat.name}
                    </h3>
                    <Link
                      to={`/products?category=${activeCat.id}`}
                      className="text-xs text-ink hover:text-brand"
                    >
                      همه مدل‌ها
                    </Link>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {catProducts.data.results.map((p) => (
                      <Link
                        key={p.id}
                        to={`/products/${p.slug}`}
                        className="group flex items-center gap-3 rounded-2xl border border-line/70 p-2.5 transition-colors hover:border-brand"
                      >
                        <ShoeArt
                          src={p.imageUrl}
                          alt={p.title}
                          className="h-12 w-16 shrink-0 text-brand transition-transform group-hover:scale-105"
                        />
                        <div className="min-w-0 flex-1 text-xs">
                          <b className="block truncate group-hover:text-brand">
                            {p.title}
                          </b>
                          <span className="mt-0.5 block font-bold text-brand">
                            {formatPrice(p.price)}
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )} */}
            </section>
          )}
        </div>
      )}
    </div>
  );
}