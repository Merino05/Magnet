import { Link } from "react-router-dom";
import { ShoppingCart, Heart, Eye } from "iconsax-reactjs";
import { useCart } from "../../context/CartContext";
import { formatPrice } from "../../utils/format";
import ShoeArt from "./ShoeArt";
export default function ProductCard({ p }) {
  const { add } = useCart(),
    off = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
  return (
    <article className="relative w-60 rounded-2xl border border-line bg-card p-4 text-center shadow-card">
      {off > 0 && (
        <span className="absolute top-0 left-1/2 -translate-x-1/2 rounded-b-lg bg-rose-600 px-3 text-[11px] text-white">
          {off.toLocaleString("fa-IR")}٪ تخفیف
        </span>
      )}
      <button
        aria-label="افزودن به علاقه‌مندی"
        className="absolute top-3 left-3 text-ink"
      >
        <Heart size={18} />
      </button>
      <ShoeArt
        src={p.imageUrl}
        alt={p.title}
        className="mx-auto my-4 h-28 w-full text-brand"
      />
      <h3 className="truncate text-sm font-bold">{p.title}</h3>
      <p className="mt-3 font-black text-brand">{formatPrice(p.price)}</p>
      <del className="block h-5 text-xs text-ink">
        {off > 0 && formatPrice(p.oldPrice)}
      </del>
      <div className="mt-3 flex justify-center text-xs">
        <button
          onClick={() => add(p)}
          className="flex items-center gap-1 font-bold text-button"
        ><Link
          to={`/products/${p.slug}`}
          className="flex items-center gap-1 "
        >
          <ShoppingCart size={16} />
          خرید محصول
       </Link>  </button>
        
         
      </div>
    </article>
  );
}
