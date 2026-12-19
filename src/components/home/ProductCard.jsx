import { Link } from "react-router-dom";
import { ShoppingCart, Heart } from "iconsax-reactjs";
import { useCart } from "../../context/CartContext";
import { formatPrice } from "../../utils/format";
import ShoeArt from "./ShoeArt";

export default function ProductCard({ p, wide = false }) {
  const { add } = useCart(),
    off = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;

  return (
    <article
      className={`group relative ${wide ? "w-full" : "w-60"} overflow-hidden rounded-2xl border border-card bg-card p-4 text-center shadow-card transition-all duration-500 ease-out hover:-translate-y-2 hover:scale-[1.02] hover:border-brand/50 hover:shadow-2xl hover:shadow-brand/30`}
    >
      {/* نور متحرک که روی کارت عبور می‌کند */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full -skew-x-12 bg-linear-to-r from-transparent via-white/15 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-full"
      />

      {/* هاله‌ی رنگی پشت کفش */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-12 size-32 -translate-x-1/2 rounded-full bg-brand/0 blur-2xl transition-all duration-500 group-hover:bg-brand/30"
      />

      {off > 0 && (
        <span className="absolute top-0 left-1/2 z-10 -translate-x-1/2 rounded-b-lg bg-rose-600 px-3 text-[11px] text-white transition-transform duration-300 group-hover:scale-110">
          {off.toLocaleString("fa-IR")}٪ تخفیف
        </span>
      )}

      <button
        aria-label="افزودن به علاقه‌مندی"
        className="absolute top-3 left-3 z-10 text-ink transition-all duration-300 hover:scale-125 hover:text-rose-500 active:scale-95"
      >
        <Heart size={18} />
      </button>

      {/* تصویر کفش: با هاور کمی بزرگ و بالا می‌رود */}
      <div className="relative">
        <ShoeArt
          src={p.imageUrl}
          alt={p.title}
          className="mx-auto my-4 h-28 w-full text-brand transition-all duration-500 ease-out group-hover:-translate-y-1 group-hover:scale-110 group-hover:-rotate-6"
        />
      </div>

      <h3 className="truncate text-sm font-bold transition-colors duration-300 group-hover:text-brand">
        {p.title}
      </h3>

      <p className="mt-3 font-black text-brand transition-transform duration-300 group-hover:scale-105">
        {formatPrice(p.price)}
      </p>

      <del className="block h-5 text-xs text-ink">
        {off > 0 && formatPrice(p.oldPrice)}
      </del>

      {/* دکمه‌ی خرید: از پایین وارد می‌شود */}
      <div className="mt-3 flex justify-center text-xs">
        <Link
          to={`/products/${p.slug}`}
          onClick={() => add(p)}
          className="flex translate-y-1 items-center gap-1 rounded-full px-4 py-2 font-bold text-button opacity-90 transition-all duration-300 hover:bg-button hover:text-white group-hover:translate-y-0 group-hover:opacity-100"
        >
          <ShoppingCart size={16} />
          خرید محصول
        </Link>
      </div>
    </article>
  );
}