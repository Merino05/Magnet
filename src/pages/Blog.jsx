import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  DocumentText,
  SearchNormal1,
  CloseCircle,
  Calendar,
  Clock,
  ArrowLeft,
} from "iconsax-reactjs";
import siteService from "../services/siteService";
import useFetch from "../hooks/useFetchWithFallback";
import BlogCard from "../components/blog/BlogCard";
import LoadingSkeleton from "../components/common/LoadingSkeleton";
import { formatDate } from "../utils/format";
import ui from "../data/ui";

export default function Blog() {
  const [sp, setSp] = useSearchParams();
  const [cat, setCat] = useState(sp.get("cat") || "همه");
  const [q, setQ] = useState(sp.get("q") || "");

  const { data: posts, loading, error } = useFetch(
    (s) => siteService.posts({}, s),
    [],
  );

  const categories = useMemo(
    () => ["همه", ...new Set(posts.map((p) => p.category).filter(Boolean))],
    [posts],
  );

  const filtered = useMemo(() => {
    const term = q.trim();
    return posts.filter((p) => {
      const matchCat = cat === "همه" || p.category === cat;
      const matchQ =
        !term ||
        p.title?.includes(term) ||
        p.excerpt?.includes(term) ||
        p.tags?.some((t) => t.includes(term));
      return matchCat && matchQ;
    });
  }, [posts, cat, q]);

  const featured = posts[0];
  const rest =
    cat === "همه" && !q.trim() ? filtered.slice(1) : filtered;

  if (loading) return <LoadingSkeleton rows={5} />;
  if (error)
    return (
      <p role="alert" className="py-20 text-center">
        {ui.error}
      </p>
    );

  return (
    <div className="mx-auto max-w-[1180px] space-y-10 px-4 py-8 pb-24 xl:px-0">
      {/* مسیر صفحه و هدر */}
      <header className="space-y-4">
        <nav aria-label="مسیر صفحه" className="text-xs text-ink">
          <Link to="/" className="hover:text-brand">
            خانه
          </Link>{" "}
          / وبلاگ
        </nav>

        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="flex items-center gap-2 text-2xl font-black md:text-3xl">
              <DocumentText size={28} variant="Bulk" className="text-brand" />
              مجله و وبلاگ مگنت
            </h1>
            <p className="mt-1 text-sm text-ink">
              راهنمای انتخاب سایز، نگهداری کفش، استایل و نکات تخصصی دویدن.
            </p>
          </div>

          <label className="flex h-11 w-full items-center gap-2 rounded-xl border border-line bg-card px-4 transition-colors focus-within:border-brand md:w-80">
            <SearchNormal1 size={18} className="shrink-0 text-ink" />
            <input
              type="search"
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                if (e.target.value) sp.set("q", e.target.value);
                else sp.delete("q");
                setSp(sp, { replace: true });
              }}
              placeholder="جستجو در مقالات..."
              aria-label="جستجو در مقالات"
              className="w-full bg-transparent text-xs outline-none focus-visible:outline-none"
            />
            {q && (
              <button
                type="button"
                aria-label="پاک کردن"
                onClick={() => {
                  setQ("");
                  sp.delete("q");
                  setSp(sp, { replace: true });
                }}
                className="text-ink hover:text-button"
              >
                <CloseCircle size={17} />
              </button>
            )}
          </label>
        </div>
      </header>

      {/* هرو سکشن مقاله ویژه */}
      {featured && cat === "همه" && !q.trim() && (
        <section
          aria-label="مقاله ویژه"
          className="grid overflow-hidden rounded-xl border border-line bg-card shadow-card lg:grid-cols-12"
        >
          <Link
            to={`/blog/${featured.slug || featured.id}`}
            className="group relative min-h-60 overflow-hidden lg:col-span-6"
          >
            <img
              src={featured.imageUrl}
              alt={featured.title}
              className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            {featured.category && (
              <span className="absolute top-4 right-4 rounded-xl bg-button px-3 py-1 text-xs font-bold text-white">
                {featured.category}
              </span>
            )}
          </Link>

          <div className="flex flex-col justify-between gap-5 p-6 md:p-8 lg:col-span-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-4 text-xs text-ink">
                <span className="inline-flex items-center gap-1">
                  <Calendar size={14} className="text-brand" />
                  {formatDate(featured.createdAt)}
                </span>
                {featured.readTime && (
                  <span className="inline-flex items-center gap-1">
                    <Clock size={14} className="text-brand" />
                    {featured.readTime} مطالعه
                  </span>
                )}
              </div>

              <h2 className="text-xl font-black leading-9 text-fg md:text-2xl">
                <Link
                  to={`/blog/${featured.slug || featured.id}`}
                  className="hover:text-brand"
                >
                  {featured.title}
                </Link>
              </h2>

              <p className="text-sm leading-7 text-ink">{featured.excerpt}</p>
            </div>

            <div className="flex items-center justify-between border-t border-line pt-4">
              <span className="text-xs font-bold text-ink">
                نویسنده: {featured.author || "تیم مگنت"}
              </span>
              <Link
                to={`/blog/${featured.slug || featured.id}`}
                className="inline-flex items-center gap-2 rounded-xl bg-button px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-brand"
              >
                مطالعه مقاله
                <ArrowLeft size={15} />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* فیلتر موضوعات */}
      <div className="rail gap-2">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={cat === c}
            onClick={() => setCat(c)}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition-colors active:translate-y-px ${
              cat === c
                ? "bg-brand text-white"
                : "bg-soft text-ink hover:text-brand"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* گرید مقالات */}
      {rest.length === 0 ? (
        <div className="grid place-items-center gap-3 rounded-xl border border-dashed border-line bg-card py-16 text-center text-ink">
          <DocumentText size={42} variant="Bulk" className="text-brand" />
          <p className="text-sm font-bold">مقاله‌ای با این فیلتر پیدا نشد.</p>
          <button
            type="button"
            onClick={() => {
              setCat("همه");
              setQ("");
            }}
            className="rounded-xl bg-brand px-5 py-2 text-xs font-bold text-white"
          >
            نمایش همه مقالات
          </button>
        </div>
      ) : (
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((post) => (
            <li key={post.id}>
              <BlogCard post={post} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}