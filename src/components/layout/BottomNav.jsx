import { NavLink } from "react-router-dom";
import { Home2, Category, ShoppingCart, User } from "iconsax-reactjs";
import { useCart } from "../../context/CartContext";
export default function BottomNav({ onMenu }) {
  const { count } = useCart();
  const cls = ({ isActive }) =>
    `relative flex flex-1 flex-col items-center gap-1 py-2 ${isActive ? "text-brand font-bold" : "text-ink"}`;
  const item = (to, label, I) => (
    <NavLink to={to} end className={cls}>
      {({ isActive }) => (
        <>
          <I size={24} variant={isActive ? "Bold" : "Linear"} />
          {label}
          {to === "/cart" && count > 0 && (
            <span className="absolute top-1 right-1/2 -mr-5 rounded-full bg-rose-600 px-1.5 text-[10px] text-white">
              {count.toLocaleString("fa-IR")}
            </span>
          )}
        </>
      )}
    </NavLink>
  );
  return (
    <nav
      aria-label="ناوبری پایین"
      className="fixed inset-x-0 bottom-0 z-40 flex border-t border-line bg-card pb-[env(safe-area-inset-bottom)] text-[11px] shadow-card lg:hidden md:hidden"
    >
      {item("/", "خانه", Home2)}
      <button
        onClick={onMenu}
        className="flex flex-1 flex-col items-center gap-1 py-2 text-ink"
      >
        <Category size={24} />
        دسته‌ها
      </button>
      {item("/cart", "سبد خرید", ShoppingCart)}
      {item("/profile", "حساب من", User)}
    </nav>
  );
}
