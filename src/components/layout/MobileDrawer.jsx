import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Add, ArrowDown2, Call } from "iconsax-reactjs";
import { CatIcon, Groups } from "./MegaMenu";
export default function MobileDrawer({
  open,
  onClose,
  categories,
  settings: s,
}) {
  const [active, setActive] = useState(null);
  useEffect(() => {
    if (!open) return;
    const esc = (e) => e.key === "Escape" && onClose();
    addEventListener("keydown", esc);
    document.body.style.overflow = "hidden";
    return () => {
      removeEventListener("keydown", esc);
      document.body.style.overflow = "";
    };
  }, [open]);
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 lg:hidden "
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="منو"
        onClick={(e) => {
          e.stopPropagation();
          if (e.target.closest("a")) onClose();
        }}
        className="h-full w-[85%] max-w-sm overflow-y-auto bg-card p-4 pb-24 text-sm"
      >
        <div className="mb-5 flex items-center justify-between border-b border-line pb-3">
          <b className="text-base font-black text-brand">{s.name}</b>
          <button
            autoFocus
            aria-label="بستن"
            onClick={onClose}
            className="grid size-9 place-items-center rounded-full bg-soft text-ink transition-all duration-200 hover:bg-button/15 hover:text-button active:scale-95"
          >
            <Add size={22} className="rotate-45" />
          </button>
        </div>
        <h2 className="mb-1 text-xs text-ink">دسته‌بندی‌ها</h2>
        {categories.map((c) => (
          <div key={c.id} className="border-b border-line">
            <button
              aria-expanded={active === c.id}
              onClick={() => setActive(active === c.id ? null : c.id)}
              className="flex w-full items-center gap-3 py-3 font-bold"
            >
              <CatIcon
                name={c.icon}
                size={22}
                variant="Bulk"
                className="text-brand"
              />
              {c.name}
              <ArrowDown2 size={16} className="ms-auto" />
            </button>
            {active === c.id && (
              <div className="pb-4">
                <Groups cat={c} />
              </div>
            )}
          </div>
        ))}
        <nav aria-label="منوی اصلی" className="mt-4 flex flex-col gap-3">
          {s.menu.map((m) => (
            <Link key={m.label} to={m.to}>
              {m.label}
            </Link>
          ))}
        </nav>
        <a
          href={`tel:${s.contact.phone}`}
          className="mt-6 flex items-center justify-center gap-2 rounded-full bg-soft p-3 text-brand"
        >
          <Call size={18} />
          پشتیبانی و مشاوره
        </a>
      </div>
    </div>
  );
}
