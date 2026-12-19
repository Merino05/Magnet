import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ShoppingCart,
  Heart,
  Add,
  Minus,
  TickCircle,
  ShieldTick,
  Refresh2,
  Card,
} from "iconsax-reactjs";
import productService from "../services/productService";
import useFetch from "../hooks/useFetchWithFallback";
import { useSite } from "../context/SiteSettingsContext";
import { useCart } from "../context/CartContext";
import ProductCard from "../components/home/ProductCard";
import ShoeArt from "../components/home/ShoeArt";
import SafeHtml from "../components/common/SafeHtml";
import LoadingSkeleton from "../components/common/LoadingSkeleton";
import { formatPrice } from "../utils/format";
import ui from "../data/ui";
import ProductReviews from "../components/product/ProductReviews";

const perks = [
  [ShieldTick, "ضمانت اصالت"],
  [Refresh2, "۷ روز بازگشت"],
  [Card, "پرداخت در محل"],
];
const btn = "rounded-xl transition-colors active:translate-y-px";
export default function ProductDetail() {
  const { slug } = useParams(),
    { categories } = useSite(),
    { add } = useCart();
  const {
    data: p,
    loading,
    error,
  } = useFetch((s) => productService.detail(slug, s), null, [slug]);
  const rel = useFetch(
    (s) =>
      p
        ? productService.list({ category: p.category, page_size: 6 }, s)
        : Promise.resolve({ results: [] }),
    { results: [] },
    [p?.id],
  );
  const [img, setImg] = useState(0),
    [size, setSize] = useState(null),
    [qty, setQty] = useState(1),
    [tab, setTab] = useState("desc"),
    [msg, setMsg] = useState(null),
    [reviewCount, setReviewCount] = useState(null);
  if (loading) return <LoadingSkeleton rows={5} />;
  if (error && error.status !== 404)
    return (
      <p role="alert" className="py-20 text-center">
        {ui.error}
      </p>
    );
  if (!p)
    return (
      <div className="py-20 text-center">
        <h1 className="text-2xl font-black">محصول پیدا نشد</h1>
        <Link to="/products" className="mt-4 inline-block text-brand">
          بازگشت به محصولات
        </Link>
      </div>
    );
  const imgs = (p.images?.length ? p.images : [p.imageUrl])
    .map((i) => (typeof i === "string" ? i : i?.image))
    .filter(Boolean);
  const specs = (p.specs || []).map((x) =>
    Array.isArray(x) ? x : [x.name, x.value],
  );
  const cat = categories.find((c) => c.id === p.category),
    off = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
  const needSize = p.sizes?.length > 0;
  const submit = () => {
    if (needSize && !size)
      return setMsg({ err: true, t: "لطفاً سایز را انتخاب کنید." });
    add(p, { size, qty });
    setMsg({ t: "به سبد خرید اضافه شد." });
  };
  return (
    <div className="mx-auto max-w-[1180px] px-4 py-8 pb-28 xl:px-0 lg:pb-8">
      <nav aria-label="مسیر صفحه" className="mb-6 text-xs text-ink">
        <Link to="/" className="hover:text-brand">
          خانه
        </Link>{" "}
        /{" "}
        <Link to="/products" className="hover:text-brand">
          محصولات
        </Link>
        {cat && (
          <>
            {" "}
            /{" "}
            <Link
              to={`/products?category=${cat.id}`}
              className="hover:text-brand"
            >
              {cat.name}
            </Link>
          </>
        )}{" "}
        / {p.title}
      </nav>
      <div className="grid gap-8 lg:grid-cols-2">
        <section aria-label="گالری">
          <div className="relative grid aspect-square place-items-center overflow-hidden rounded-3xl border border-line bg-card">
            {off > 0 && (
              <span className="absolute top-4 right-4 rounded-full bg-button px-3 py-1 text-xs font-bold text-white">
                {off.toLocaleString("fa-IR")}٪ تخفیف
              </span>
            )}
            {imgs[img] ? (
              <img
                src={imgs[img]}
                alt={p.title}
                className="size-full object-contain p-6"
              />
            ) : (
              <ShoeArt className="w-2/3 text-brand" />
            )}
          </div>
          {imgs.length > 1 && (
            <ul className="mt-3 flex gap-3">
              {imgs.map((src, i) => (
                <li key={i}>
                  <button
                    aria-label={`تصویر ${(i + 1).toLocaleString("fa-IR")}`}
                    aria-pressed={i === img}
                    onClick={() => setImg(i)}
                    className={`size-20 overflow-hidden rounded-2xl border-2 bg-card ${i === img ? "border-brand" : "border-line"}`}
                  >
                    <img src={src} alt="" className="size-full object-cover" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
        <section aria-labelledby="p-title" className="space-y-5">
          <h1 id="p-title" className="text-2xl font-black md:text-3xl">
            {p.title}
          </h1>
          <p className="flex items-baseline gap-3">
            <b className="text-2xl text-brand">{formatPrice(p.price)}</b>
            {off > 0 && (
              <del className="text-sm text-ink">{formatPrice(p.oldPrice)}</del>
            )}
          </p>
          {p.shortDescription && (
            <p className="leading-7 text-ink">{p.shortDescription}</p>
          )}
          {needSize && (
            <fieldset>
              <legend className="mb-2 font-bold">سایز</legend>
              <div className="flex flex-wrap gap-2">
                {p.sizes.map(({ size: z, inStock }) => (
                  <label
                    key={z}
                    className="grid size-12 cursor-pointer place-items-center rounded-xl border border-line bg-card text-sm has-[:checked]:border-brand has-[:checked]:bg-brand has-[:checked]:text-white has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-40 has-[:disabled]:line-through"
                  >
                    <input
                      type="radio"
                      name="size"
                      value={z}
                      disabled={!inStock}
                      checked={size === z}
                      onChange={() => {
                        setSize(z);
                        setMsg(null);
                      }}
                      className="sr-only"
                    />
                    {z.toLocaleString("fa-IR")}
                  </label>
                ))}
              </div>
            </fieldset>
          )}
          <div className="flex flex-wrap items-center gap-3">
            <div
              className="flex items-center rounded-xl border border-line"
              role="group"
              aria-label="تعداد"
            >
              <button
                aria-label="کم کردن"
                disabled={qty <= 1}
                onClick={() => setQty(qty - 1)}
                className="grid size-11 place-items-center disabled:opacity-40"
              >
                <Minus size={18} />
              </button>
              <output className="w-8 text-center font-bold">
                {qty.toLocaleString("fa-IR")}
              </output>
              <button
                aria-label="زیاد کردن"
                disabled={qty >= 10}
                onClick={() => setQty(qty + 1)}
                className="grid size-11 place-items-center disabled:opacity-40"
              >
                <Add size={18} />
              </button>
            </div>
            <button
              onClick={submit}
              className={`${btn} flex h-11 flex-1 items-center justify-center gap-2 bg-button px-3 sm:px-6 hover:font-bold text-white hover:bg-brand`}
            >
              <ShoppingCart size={20} className="shrink-0" />
              <span className="whitespace-nowrap text-xs sm:text-sm">
                افزودن به سبد خرید
              </span>
            </button>
            <button
              aria-label="افزودن به علاقه‌مندی"
              className={`${btn} grid size-11 place-items-center border border-line text-ink hover:text-brand`}
            >
              <Heart size={20} />
            </button>
          </div>
          <p
            role="status"
            className={`min-h-6 text-sm ${msg?.err ? "text-button" : "text-brand"}`}
          >
            {msg && (
              <>
                {!msg.err && <TickCircle size={16} className="ml-1 inline" />}
                {msg.t}{" "}
                {!msg.err && (
                  <Link to="/cart" className="font-bold underline">
                    مشاهده سبد
                  </Link>
                )}
              </>
            )}
          </p>
          <ul className="grid grid-cols-3 gap-2 border-t border-line pt-5 text-center text-xs">
            {perks.map(([I, t]) => (
              <li key={t} className="flex flex-col items-center gap-2">
                <I size={26} variant="Bulk" className="text-brand" />
                {t}
              </li>
            ))}
          </ul>
        </section>
      </div>
      <section className="mt-12" aria-label="اطلاعات بیشتر">
        <div
          role="tablist"
          className="flex gap-2 border-b border-line justify-center"
        >
          {[
            ["desc", "توضیحات"],
            ["spec", "مشخصات"],
            [
              "comm",
              reviewCount
                ? `نظرات (${reviewCount.toLocaleString("fa-IR")})`
                : "نظرات",
            ],
          ].map(([k, l]) => (
            <button
              key={k}
              role="tab"
              aria-selected={tab === k}
              onClick={() => setTab(k)}
              className={`px-5 py-3 text-sm font-bold ${tab === k ? "border-b-2 border-brand text-brand" : "text-ink"}`}
            >
              {l}
            </button>
          ))}
        </div>
        <div
          role="tabpanel"
          className={tab === "comm" ? "py-6" : "py-6 justify-center grid"}
        >
          {tab === "desc" ? (
            <SafeHtml html={p.description} className="max-w-2xl leading-8" />
          ) : tab === "comm" ? (
            <ProductReviews product={p} onCountChange={setReviewCount} />
          ) : (
            <dl className="max-w-xl divide-y divide-line">
              {specs.map(([k, v]) => (
                <div
                  key={k}
                  className="flex justify-between gap-20 lg:gap-50 py-3"
                >
                  <dt className="text-ink">{k}</dt>
                  <dd className="font-bold">{v}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </section>
      {rel.data.results.filter((x) => x.id !== p.id).length > 0 && (
        <section aria-labelledby="rel-h" className="mt-8">
          <h2 id="rel-h" className="mb-4 text-xl font-black">
            محصولات مشابه
          </h2>
          <div className="rail">
            {rel.data.results
              .filter((x) => x.id !== p.id)
              .map((x) => (
                <ProductCard key={x.id} p={x} />
              ))}
          </div>
        </section>
      )}
      <div className="fixed inset-x-0 bottom-16 z-30 flex items-center justify-between gap-3 border-t border-line bg-card px-4 py-3 lg:hidden">
        <b className="text-brand">{formatPrice(p.price)}</b>
        <button
          onClick={submit}
          className={`${btn} bg-button px-6 py-2.5 text-sm font-bold text-on-brand`}
        >
          افزودن به سبد
        </button>
      </div>
    </div>
  );
}
