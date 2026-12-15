import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Man,
  Woman,
  Happyemoji,
  Activity,
  Bag2,
  ArrowDown2,
} from "iconsax-reactjs";
const icons = {
  man: Man,
  woman: Woman,
  kid: Happyemoji,
  sport: Activity,
  bag: Bag2,
};
export const CatIcon = ({ name, ...p }) => {
  const I = icons[name] || Bag2;
  return <I {...p} />;
};
export const Groups = ({ cat }) => (
  <div className="grid grid-cols-2 gap-6 md:grid-cols-3">
    {cat.groups?.map((g) => (
      <div key={g.title}>
        <h3 className="mb-2 font-bold text-brand text-base">{g.title}</h3>
        <ul className="space-y-2">
          {g.items.map((i) => (
            <li key={i}>
              <Link
                to={`/products?category=${cat.id}&q=${encodeURIComponent(i)}`}
                className="text-ink hover:text-brand"
              >
                {i}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    ))}
  </div>
);
export default function MegaMenu({ categories }) {
  const [active, setActive] = useState(null),
    { key } = useLocation();
  useEffect(() => setActive(null), [key]);
  const cat = categories.find((c) => c.id === active);
  return (
    <nav
      aria-label="دسته‌بندی محصولات"
      className="relative"
      onMouseLeave={() => setActive(null)}
      onKeyDown={(e) => e.key === "Escape" && setActive(null)}
    >
      <ul className="flex gap-2">
        {categories.map((c) => (
          <li key={c.id}>
            <button
              aria-expanded={active === c.id}
              onMouseEnter={() => setActive(c.id)}
              onClick={() => setActive(c.id)}
              className="flex items-center gap-1 rounded-lg px-3 py-2 aria-expanded:bg-white/20"
            >
              <CatIcon name={c.icon} size={18} />
              {c.name}
              <ArrowDown2 size={12} />
            </button>
          </li>
        ))}
      </ul>
      {cat && (
        <div className="absolute top-full right-0 z-30 w-[640px] pt-4">
          <div className="rounded-2xl border border-line bg-card p-6 text-fg shadow-card">
            <Groups cat={cat} />
          </div>
        </div>
      )}
    </nav>
  );
}
