import { useState } from "react";
import { Link } from "react-router-dom";
import shoe from '../assets/shoes.png';
import {
  ArrowLeft,
  Flash,
  Category,
  DiscountShape,
  DocumentText,
  Calendar,
  ShoppingCart,
} from "iconsax-reactjs";
import productService from "../services/productService";
import siteService from "../services/siteService";
import useFetch from "../hooks/useFetchWithFallback";
import { useSite } from "../context/SiteSettingsContext";
import { useCart } from "../context/CartContext";
import ProductCard from "../components/home/ProductCard";
import ShoeArt from "../components/home/ShoeArt";
import LoadingSkeleton from "../components/common/LoadingSkeleton";
import { formatPrice, formatDate, safeHref } from "../utils/format";
import ui from "../data/ui";
import ParrotButton from "../components/home/ParrotButton";
const Title = ({ icon: I, children }) => (
  <div className="mb-3 flex items-center justify-between">
    <h2 className="flex items-center gap-2 text-lg font-black">
      <I size={24} variant="Bulk" className="text-brand" />
      {children}
    </h2>
    <Link
      to="/products"
      className="rounded-full bg-soft px-4 py-1 text-xs text-ink"
    >
      مشاهده همه
    </Link>
  </div>
);
const Banner = ({ b, className = "" }) => (
  <Link
    to={safeHref(b.link)}
    className={`relative flex flex-col justify-center overflow-hidden rounded-2xl bg-linear-to-l from-[#3d3276] to-[#8b7be8] p-6 text-white ${className}`}
  >
    <ShoeArt
      src={b.imageUrl}
      className="absolute -bottom-2 left-2 h-3/4 w-1/2 opacity-30"
    />
    <strong className="relative text-lg md:text-xl">{b.title}</strong>
    <span className="relative text-xs opacity-80">{b.subtitle}</span>
    <ArrowLeft size={20} className="relative mt-2" />
  </Link>
);
export default function Home() {
  const products = useFetch((s) => productService.list({ page_size: 20 }, s), {
    results: [],
  });
  const banners = useFetch(siteService.banners, []),
    content = useFetch(siteService.home, { brands: [], posts: [] });
  const { categories } = useSite(),
    { add } = useCart(),
    [tab, setTab] = useState(0);
  if (products.loading || banners.loading) return <LoadingSkeleton rows={6} />;
  if (products.error)
    return (
      <p role="alert" className="p-10 text-center">
        {ui.error}
      </p>
    );
  const all = products.data.results,
    sale = all.filter((p) => p.oldPrice),
    featured = sale[0];
  const by = (pos) => banners.data.filter((b) => b.position === pos),
    tabbed = all.filter((p) => !tab || p.category === tab);
  return (
    <>
      <h1 className="sr-only">فروشگاه کفش</h1>
      {by("hero").map((b) => {
  // جدا کردن آخرین کلمه تیتر برای دو رنگ شدن (بنفش روشن + نارنجی مثل TONIGHT, LIVE.)
  const words = b.title?.trim().split(" ") ?? [];
  const lastWord = words.length > 1 ? words.pop() : "";
  const firstPart = words.join(" ");
console.log("HERO BANNER:", b);           // ← اینجا درست
  console.log("image_url:", b.imageUrl);
  return (
    <section
      key={b.id}
      className="relative overflow-hidden  bg-[#0b0a10] pt-48 pb-16 text-white md:pt-36 md:pb-20"
    >
      {/* نورهای پس‌زمینه (گرادیانت محیطی بنفش و نارنجی) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-96 w-96 rounded-full bg-[#8b7be8]/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -left-16 h-[420px] w-[420px] rounded-full bg-[#ff5a2c]/25 blur-[130px]"
      />
      {/* سایه ملایم بالای بنر برای خوانایی منوی بالای صفحه */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-linear-to-b from-black/70 to-transparent"
      />

      <div className="relative mx-auto grid max-w-[1180px] items-center gap-10 px-4 lg:grid-cols-12 xl:px-0">
        {/* ستون متن و دکمه (سمت راست در فارسی) */}
        <div className="z-10 text-right lg:col-span-7">
          <h2 className="text-4xl font-black leading-[1.15] tracking-tight sm:text-6xl lg:text-7xl">
            <span className="block text-[#c5b9f5]">{firstPart || b.title}</span>
            {lastWord && (
              <span className="mt-1 block text-[#ff5a2c]">{lastWord}.</span>
            )}
          </h2>

          <p className="mt-5 max-w-md text-sm leading-7 text-white/65 md:text-base">
            {b.subtitle}
          </p>

          {/*باکس شیشه‌ای تیره  */}
          <div className="mt-8 inline-flex flex-wrap items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 backdrop-blur-md">
            <Link
              to={safeHref(b.link)}
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[#ff5a2c] px-6 py-2.5 text-sm font-bold text-white shadow-[0_0_25px_rgba(255,90,44,0.4)] transition-transform duration-300 hover:scale-105"
            >
              {/* افکت رد شدن نور روی دکمه */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full -skew-x-12 bg-linear-to-r from-transparent via-white/35 to-transparent group-hover:translate-x-full group-hover:transition-transform group-hover:duration-700"
              />
              <span className="relative z-10">مشاهده محصولات</span>
            </Link>

            <div className="px-2 text-right">
              <span className="block text-[11px] font-bold tracking-wider text-white/45">
               {b.cardtitle}
              </span>
              <span className="text-xs font-medium text-white/85">
            {b.description}
              </span>
            </div>
          </div>

          {/* خط آمار/متن ظریف پایین مثل زیرنویس عکس */}
          <div className="mt-8 max-w-sm">
            <div className="h-0.5 w-full overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-1/3 rounded-full bg-[#ff5a2c]" />
            </div>
            <p className="mt-3 text-xs tracking-wide text-white/45">
              ارسال رایگان بالای ۲ میلیون • ۷ روز ضمانت تعویض سایز
            </p>
          </div>
        </div>

        {/* ستون تصویر بنر (سمت چپ، محوشده در پس‌زمینه تیره) */}
        <div className="relative flex min-h-[340px] items-center justify-center lg:col-span-5 lg:min-h-[480px]">
          {b.imageUrl ? (
            <div className="relative w-full max-w-md overflow-hidden rounded-3xl">
              <img
                src={b.imageUrl}
                alt={b.title}
                className="h-[380px] w-full object-cover object-center lg:h-[500px]"
              />
              {/* محو کردن لبه‌های تصویر داخل پس‌زمینه تیره */}
              {/* <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#0b0a10] via-transparent to-[#0b0a10]/30"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-linear-to-l from-[#0b0a10]/80 via-transparent to-transparent"
              /> */}
            </div>
          ) : (
            <ShoeArt className="w-full max-w-md -rotate-12 text-[#c5b9f5] drop-shadow-[0_25px_55px_rgba(255,90,44,0.3)]" />
            
          )}
        </div>
      </div>
    </section>
  );
})}

      <div className="mx-auto max-w-295 space-y-10 px-4 pt-10 xl:px-0">
         <div className="rail md:grid md:grid-cols-3">
        {by("tile").map((b) => (
          <Banner key={b.id} b={b} className="h-40 w-72 " />
        ))}
      </div>
        <section>
          <Title icon={Flash}>پرطرفدارهای جدید</Title>
          <div className="rail">
            {all.map((p) => (
              <ProductCard key={p.id} p={p} />
            ))}
          </div>
        </section>
        {featured && (
          <section className="grid overflow-hidden rounded-2xl bg-bg text-white md:grid-cols-2">
            <div className="space-y-4 p-8">
              <span className="rounded-full text-button bg-button/20 px-3 py-1 text-xs mb-5">
                پیشنهاد ویژه
              </span>
              <h2 className="text-2xl mt-3 font-black">{featured.title}</h2>
              <p className="text-sm leading-7 opacity-80">
                رویه‌ی تنفسی، زیره‌ی سبک و ضمانت تعویض سایز.
              </p>
              <p>
                <b className="text-xl">{formatPrice(featured.price)}</b>{" "}
                <del className="text-xs opacity-60">
                  {formatPrice(featured.oldPrice)}
                </del>
              </p>
              <ParrotButton onClick={() => add(featured)}>افزودن به سبد خرید</ParrotButton>
              <button
                onClick={() => add(featured)}
                className="flex items-center gap-2 rounded-full bg-button px-5 py-2 text-sm font-bold "
              >
                <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-linear-to-r from-transparent to-transparent group-hover:translate-x-full group-hover:transition-transform group-hover:duration-700"
              />
                <ShoppingCart size={18} />
                افزودن به سبد خرید
              </button>
            </div>
            <div className="grid place-items-center bg-white/15 p-8">
              <img
                src={shoe}
                alt={featured.title}
                className="w-full max-w-1/2 -rotate-12"
              />
            </div>
          </section>
        )}
        <section>
          <Title icon={Category}>انتخاب بر اساس دسته</Title>
          <div className="rail text-sm">
            {[{ id: 0, name: "همه" }, ...categories].map((c) => (
              <button
                key={c.id}
                aria-pressed={tab === c.id}
                onClick={() => setTab(c.id)}
                className={
                  tab === c.id
                    ? "border-b-2 border-brand px-3 font-bold text-brand"
                    : "px-3 text-ink"
                }
              >
                {c.name}
              </button>
            ))}
          </div>
          {!tabbed.length && (
            <p className="py-6 text-center text-ink">
              محصولی در این دسته نیست.
            </p>
          )}
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {tabbed.slice(0, 8).map((p) => (
              <li key={p.id}>
                <Link
                  to={`/products/${p.slug}`}
                  className="flex items-center gap-3 rounded-xl border border-line bg-card p-3"
                >
                  <ShoeArt src={p.imageUrl} className="h-12 w-20 text-brand" />
                  <span className="text-xs">
                    <b className="block">{p.title}</b>
                    <span className="text-brand">{formatPrice(p.price)}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <div className="grid gap-4 md:grid-cols-2">
          {by("wide").map((b) => (
            <Banner key={b.id} b={b} className="h-32" />
          ))}
        </div>
        <section>
          <Title icon={DiscountShape}>تخفیف‌دارها</Title>
          <div className="rail">
            {sale.map((p) => (
              <ProductCard key={p.id} p={p} />
            ))}
          </div>
        </section>
        <section
          aria-label="برندها"
          className="rail justify-between "
        >
          {content.data.brands.map((b) => (
            <span key={b} className="text-xl font-black text-ink rounded-2xl bg-soft px-6 py-8">
              {b}
            </span>
          ))}
        </section>
        <section>
          <Title icon={DocumentText}>مطالب وبلاگ</Title>
          <div className="grid gap-4 md:grid-cols-3">
            {content.data.posts.map((p) => (
              <article
                key={p.id}
                className="rounded-2xl bg-card p-4 shadow-card"
              >
                <div className="grid h-36 place-items-center rounded-xl bg-soft">
                  <ShoeArt className="h-20 text-brand" />
                </div>
                <p className="mt-3 flex items-center gap-1 text-xs text-ink">
                  <Calendar size={14} />
                  {formatDate(p.createdAt)}
                </p>
                <h3 className="mt-1 text-sm font-bold">{p.title}</h3>
                <p className="mt-1 text-xs text-ink">{p.excerpt}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
