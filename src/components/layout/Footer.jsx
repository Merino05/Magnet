import { Link } from "react-router-dom";
import { useSite } from "../../context/SiteSettingsContext";
import SafeHtml from "../common/SafeHtml";
import { safeHref } from "../../utils/format";
import ui from "../../data/ui";
import {
  ShieldTick,
  Card,
  Headphone,
  Refresh2,
  TruckFast,
  Call,
  Sms,
  Location,
} from "iconsax-reactjs";
const icons = [ShieldTick, Card, Headphone, Refresh2, TruckFast];
export default function Footer() {
  const { settings: s } = useSite();
  return (
    <footer className="mx-auto mt-16 max-w-[1224px] px-4 pb-6 text-xs text-ink">
      <ul className="mx-auto grid w-[90%] grid-cols-2 gap-4 rounded-t-3xl bg-soft p-6 text-center font-bold text-brand md:grid-cols-5">
        {s.features.map((f, i) => {
          const I = icons[i % 5];
          return (
            <li
              key={f}
              className="flex flex-col items-center gap-2 last:col-span-2 md:last:col-span-1"
            >
              <I size={32} variant="Bulk" className="text-button/75" />
              {f}
            </li>
          );
        })}
      </ul>
      <section
        aria-label="درباره ما"
        className="rounded-3xl bg-brand p-6 leading-7 text-white"
      >
        <h2 className="text-base font-black">{s.name}</h2>
        <SafeHtml html={s.about} />
      </section>
      <div className="grid gap-8 py-8 sm:grid-cols-2 lg:grid-cols-4">
        {s.footerLinks.map((g) => (
          <nav key={g.title} aria-label={g.title}>
            <h3 className="mb-3 text-sm font-bold text-brand">{g.title}</h3>
            <ul className="space-y-2">
              {g.links.map((x) => (
                <li key={x.label}>
                  <Link to={safeHref(x.to)}>{x.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <address className="space-y-2 not-italic">
          <h3 className="text-sm font-bold text-brand">{ui.contact}</h3>
          <p className="flex gap-2">
            <Call size={16} />
            <span dir="ltr">{s.contact.phone}</span>
          </p>
          <p className="flex gap-2">
            <Sms size={16} />
            {s.contact.email}
          </p>
          <p className="flex gap-2">
            <Location size={16} className="shrink-0" />
            {s.contact.address}
          </p>
        </address>
      </div>
      <p className="border-t pt-4 text-center">{s.copyright}</p>
    </footer>
  );
}
