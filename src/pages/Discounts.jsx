import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { DiscountShape, Flash } from "iconsax-reactjs";
import productService from "../services/productService";
import useFetch from "../hooks/useFetchWithFallback";
import { useSite } from "../context/SiteSettingsContext";
import { PhotoDeck } from "../components/ui/photo-deck";
import ProductCard from "../components/home/ProductCard";
import LoadingSkeleton from "../components/common/LoadingSkeleton";
import { formatPrice } from "../utils/format";
import ui from "../data/ui";

const SORTS = [
  ["discount", "بیشترین تخفیف"],
  ["price", "ارزان‌ترین"],
  ["-price", "گران‌ترین"],
];

export default function Discounts() {
  const { categories } = useSite();
  const [catId, setCatId] = useState(0);
  const [sort, setSort] = useState("discount");

  const { data, loading, error } = useFetch(
    (s) => productService.list({ has_discount: true, page_size: 40 }, s),
    { results: [] },
  );

  const saleItems = useMemo(
    () => (data.results || []).filter((p) => p.oldPrice && p.oldPrice > p.price),
    [data.results],
  );

  const deckPhotos = useMemo(() => {
    return [...saleItems]
      .sort((a, b) => 1 - b.price / b.oldPrice - (1 - a.price / a.oldPrice))
      .slice(0, 6)
      .map((p) => {
        const off = Math.round((1 - p.price / p.oldPrice) * 100);
        const cat = categories.find((c) => c.id === p.category)?.name;
        return {
          src: p.imageUrl,
          title: p.title,
          place: `${formatPrice(p.price)}  (به جای ${formatPrice(p.oldPrice)})`,
          note: `${cat ? `دسته‌بندی ${cat} • ` : ""}رویه‌ی تنفسی و ضمانت اصالت و ۷ روز تعویض سایز مگنت.`,
          badge: `${off.toLocaleString("fa-IR")}٪ تخفیف ویژه`,
          to: `/products/${p.slug}`,
        };
      });
  }, [saleItems, categories]);

  const filtered = useMemo(() => {
    const list = saleItems.filter((p) => !catId || p.category === catId);
    if (sort === "price") return [...list].sort((a, b) => a.price - b.price);
    if (sort === "-price") return [...list].sort((a, b) => b.price - a.price);
    return [...list].sort(
      (a, b) => 1 - b.price / b.oldPrice - (1 - a.price / a.oldPrice),
    );
  }, [saleItems, catId, sort]);

  if (loading) return <LoadingSkeleton rows={6} />;
  if (error)
    return (
      <p role="alert" className="py-20 text-center">
        {ui.error}
      </p>
    );

  return (
    <div className="mx-auto max-w-[1180px] space-y-12 px-4 py-8 pb-24 xl:px-0">
      <div>
        <nav aria-label="مسیر صفحه" className="mb-4 text-xs text-ink">
          <Link to="/" className="hover:text-brand">
            خانه
          </Link>{" "}
          / تخفیف‌ها
        </nav>

        {/* هرو سکشن با PhotoDeck */}
        {deckPhotos.length > 0 && (
          <PhotoDeck
            photos={deckPhotos}
            heading="تخفیف‌های داغ مگنت"
          />
        )}
      </div>

      {/* فیلتر دسته + مرتب‌سازی + گرید کارت‌های محصول */}
      <section aria-labelledby="sale-list-h" className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4">
          <h1
            id="sale-list-h"
            className="flex items-center gap-2 text-xl font-black md:text-2xl"
          >
            <DiscountShape size={26} variant="Bulk" className="text-button" />
            همه محصولات تخفیف‌دار ({filtered.length.toLocaleString("fa-IR")})
          </h1>

          <div className="flex flex-wrap items-center gap-2">
            <div className="rail text-xs">
              {[{ id: 0, name: "همه" }, ...categories].map((c) => (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={catId === c.id}
                  onClick={() => setCatId(c.id)}
                  className={`rounded-xl px-4 py-2 font-bold transition-colors ${
                    catId === c.id
                      ? "bg-brand text-white"
                      : "bg-soft text-ink hover:text-brand"
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              aria-label="مرتب‌سازی"
              className="rounded-xl border border-line bg-card px-4 py-2 text-xs text-fg"
            >
              {SORTS.map(([v, l]) => (
                <option key={v} value={v}>
                  {l}
                </option>
              ))}
            </select>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="grid place-items-center gap-3 py-16 text-center text-ink">
            <Flash size={40} variant="Bulk" className="text-brand" />
            <p>در این دسته‌بندی محصول تخفیف‌داری وجود ندارد.</p>
            <button
              type="button"
              onClick={() => setCatId(0)}
              className="rounded-full bg-brand px-5 py-2 text-xs font-bold text-white"
            >
              نمایش همه تخفیف‌ها
            </button>
          </div>
        ) : (
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((p) => (
              <li key={p.id}>
                <ProductCard p={p} wide />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}