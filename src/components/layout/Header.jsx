import { useEffect, useState } from "react";
import { Link, useLocation, NavLink, useNavigate } from "react-router-dom";
import {
  HamburgerMenu,
  SearchNormal1,
  Sun1,
  Moon,
  ShoppingCart,
  User,
  Logout,
  Call,
} from "iconsax-reactjs";
import { useSite } from "../../context/SiteSettingsContext";
import { useCart } from "../../context/CartContext";
import { useTheme } from "../../context/ThemeContext";
import useAuth from "../../hooks/useAuth";
import useScrolled from "../../hooks/useScrolled";
import MegaMenu from "./MegaMenu";
import ui from "../../data/ui";
export default function Header({ onMenu, overlay = false }) {
  const { settings: s, categories } = useSite(),
    { count } = useCart(),
    { user, logout } = useAuth(),
    { theme, toggle } = useTheme(),
    go = useNavigate(),
    loc = useLocation();
  const [q, setQ] = useState("");
  const scrolled = useScrolled(40);
  const onSearch = (e) => {
    e.preventDefault();
    const term = q.trim();
    if (!term) {
      if (loc.pathname === "/products" && loc.search.includes("q=")) {
        go("/products");
      }
      return;
    }
    go(`/products?q=${encodeURIComponent(term)}`);
  };
  const match = (to) => {
    const [path, qs] = to.split("?");
    if (qs) return loc.pathname === path && loc.search.includes(qs);
    return path === "/"
      ? loc.pathname === "/"
      : loc.pathname === path || loc.pathname.startsWith(path + "/");
  };
  const queryHit = s.menu.some((m) => m.to.includes("?") && match(m.to));
  const isActive = (to) => match(to) && (to.includes("?") || !queryHit);
  const clear = overlay && !scrolled; // حالت شفاف روی بنر
  const btn = `grid size-10 place-items-center rounded-full ${clear ? "bg-white/15 text-white" : "bg-soft text-brand"}`;
  useEffect(() => {
  const urlQ =
    loc.pathname === "/products"
      ? new URLSearchParams(loc.search).get("q") || ""
      : "";
  setQ(urlQ);
}, [loc.pathname, loc.search]);
  return (
    <header
      className={`${overlay ? "fixed inset-x-0" : "sticky"} top-0 z-40 transition-colors duration-300 ${clear ? "bg-transparent text-white" : "bg-surface/95 text-fg shadow-card backdrop-blur"}`}
    >
      <div className="mx-auto grid max-w-295 grid-cols-[auto_1fr_auto] items-center gap-3 px-4 py-3 lg:flex xl:px-0">
        <button
          className={`${btn} lg:hidden`}
          aria-label={ui.menu}
          onClick={onMenu}
        >
          <HamburgerMenu size={22} />
        </button>
        <Link
          to="/"
          className={`justify-self-center text-lg font-black ${clear ? "text-white" : "text-brand"}`}
        >
          {s.name}
        </Link>
        <nav
  aria-label="منوی اصلی"
  className="hidden items-center gap-5 text-xs lg:ms-6 lg:flex"
>
  {s.menu.map((m) => {
    const active = isActive(m.to);
    return (
      <NavLink
        key={m.label}
        to={m.to}
        className={`transition-colors ${
          active
            ? clear
              ? "font-black text-white"
              : "font-black text-brand"
            : clear
              ? "text-white/60 hover:text-white"
              : "text-ink/75 hover:text-fg"
        }`}
      >
        {m.label}
      </NavLink>
    );
  })}
</nav>
        <form
          role="search"
          onSubmit={onSearch}
          className={`order-last col-span-3 flex h-11 items-center gap-2 rounded-full border px-4 transition-colors lg:order-none lg:ms-auto lg:w-64 ${
            clear
              ? "border-white/30 bg-white/10 text-white focus-within:border-white"
              : "border-line bg-card focus-within:border-brand"
          }`}
        >
          <button
            type="submit"
            aria-label="جستجو"
            className="shrink-0 text-current transition-opacity hover:opacity-80"
          >
            <SearchNormal1 size={18} />
          </button>
          <input
            type="search"
            enterKeyHint="search"
            value={q}
            maxLength={100}
            onChange={(e) => setQ(e.target.value)}
            placeholder={ui.search}
            aria-label={ui.search}
            className="w-full bg-transparent text-xs outline-none focus-visible:outline-none"
          />
        </form>
        <div className="flex gap-2">
          <button
            className={btn}
            onClick={toggle}
            aria-label={theme === "dark" ? "حالت روشن" : "حالت تیره"}
          >
            {theme === "dark" ? <Sun1 size={20} /> : <Moon size={20} />}
          </button>
          {user ? (
            <button
              onClick={logout}
              aria-label={ui.logout}
              className={`${btn} max-lg:hidden`}
            >
              <Logout size={20} />
            </button>
          ) : (
            <Link
              to="/login"
              aria-label={ui.register}
              className={`${btn} max-lg:hidden`}
            >
              <User size={20} />
            </Link>
          )}
          <Link
            to="/cart"
            aria-label={`${ui.cart}: ${count}`}
            className={`${btn} relative max-lg:hidden`}
          >
            <ShoppingCart size={20} />
            {count > 0 && (
              <span className="absolute -top-1 -left-1 rounded-full bg-rose-600 px-1.5 text-[10px] text-white">
                {count.toLocaleString("fa-IR")}
              </span>
            )}
          </Link>
        </div>
      </div>
      <div
        className={`mx-auto mb-3 hidden max-w-[1180px] items-center justify-between rounded-xl px-3 py-2 text-xs text-white transition-colors duration-300 lg:flex ${clear ? "bg-white/15 backdrop-blur" : "bg-brand"}`}
      >
        <MegaMenu categories={categories} />
        <a
          href={`tel:${s.contact.phone}`}
          className="flex items-center gap-2 rounded-full bg-white/20 px-3 py-1"
        >
          <Call size={16} />
          {ui.support}: <span dir="ltr">{s.contact.phone}</span>
        </a>
      </div>
    </header>
  );
}
