import { Link } from "react-router-dom";
import {
  ShieldTick,
  Card,
  Headphone,
  Refresh2,
  TruckFast,
  Call,
  Sms,
  Location,
  ArrowLeft,
  ArrowDown2,
} from "iconsax-reactjs";
import shoe from "../assets/about-shoe.webp";
import runner from "../assets/about-runner.webp";
import siteService from "../services/siteService";
import useFetch from "../hooks/useFetchWithFallback";
import { useSite } from "../context/SiteSettingsContext";
import { CatIcon } from "../components/layout/MegaMenu";
import SafeHtml from "../components/common/SafeHtml";
import aboutPage from "../data/aboutPage";
import ctaBg from "../assets/Footwear.avif";
const icons = [ShieldTick, Card, Headphone, Refresh2, TruckFast];
const box = "mx-auto w-full max-w-[1180px] px-4 xl:px-0";
const h2 = "text-2xl font-black md:text-3xl";
const fa = (n) => n.toLocaleString("fa-IR");
export default function About() {
  const { settings: s, categories } = useSite();
  const { data: t } = useFetch(siteService.about, aboutPage);
  const words = t.headline.trim().split(" "),
    last = words.length > 1 ? words.pop() : "",
    first = words.join(" ");
  const contact = [
    [Call, s.contact.phone, `tel:${s.contact.phone}`, true],
    [Sms, s.contact.email, `mailto:${s.contact.email}`],
    [Location, s.contact.address],
  ];
  return (
    <>
      <section
  aria-labelledby="about-h"
  className="relative overflow-hidden bg-hero-bg pt-10 text-hero-fg md:pt-5"
>
  {/* دایره‌های پس‌زمینه */}
  <div
    aria-hidden="true"
    className={`${box} pointer-events-none absolute inset-x-0 top-0 h-full`}
  >
    <div className="absolute -top-24 right-0 size-96 rounded-full bg-brand/25" />
    <div className="absolute top-1/3 -left-16 size-[420px] rounded-full bg-button/25" />
  </div>

  <div className={`${box} relative grid items-end gap-10 lg:grid-cols-12`}>
    {/* ستون متن */}
    <div className="self-center pb-16 md:pb-20 lg:col-span-7">
      <h1
        id="about-h"
        className="text-2xl font-black leading-[1.15] [overflow-wrap:break-word] sm:text-6xl lg:text-4xl"
      >
        <span className="text-hero-accent">{first || t.headline}</span>
        {last && <span className="text-button"> {last}.</span>}
      </h1>

      <p className="mt-5 max-w-md leading-8 text-hero-fg/70">{t.lead}</p>
      <p className="mt-3 text-xs text-hero-fg/50">{t.heroNote}</p>
    </div>

    {/* ستون عکس: به پایین بنر چسبیده */}
    <div className="relative flex items-end justify-center lg:col-span-5">
      <div
        aria-hidden="true"
        className="absolute bottom-0 aspect-square w-4/5 rounded-full bg-brand/30"
      />
      <img
        src={runner}
        alt="دونده با کفش ورزشی"
        width="602"
        height="900"
        className="relative block h-[380px] w-auto object-contain object-bottom lg:h-[500px]"
      />
    </div>
  </div>

  <a
    href="#promises"
    aria-label="اسکرول به پایین"
    className="group absolute bottom-6 left-1/2 flex -translate-x-1/2 animate-bounce flex-col items-center gap-2 text-button transition-colors hover:text-brand"
  >
    <span className="grid size-11 place-items-center rounded-full border border-button bg-button/40 backdrop-blur-sm transition-colors group-hover:border-brand">
      <ArrowDown2 size={20} aria-hidden="true" className="text-hero-fg" />
    </span>
    <span className="text-xs font-black  [text-shadow:0_2px_12px_var(--button)]">بیشتر بدانید</span>
  </a>
</section>

      <section aria-labelledby="promise-h" className={`${box} py-16`}>
        <h2 id="promise-h" className={`${h2} mb-8`}>
          {t.promisesTitle}
        </h2>
        <ul className="grid gap-4 md:grid-cols-6">
          {s.features.map((f, i) => {
            const I = icons[i % icons.length];
            return (
              <li
                key={f}
                className={`flex flex-col gap-4 rounded-3xl border border-line bg-card p-6 shadow-card ${i === 0 ? "md:col-span-4" : "md:col-span-2"}`}
              >
                <span className="grid size-14 place-items-center rounded-2xl bg-soft text-brand">
                  <I size={30} variant="Bulk" />
                </span>
                <h3 className="text-lg font-bold">{f}</h3>
                {t.promiseNotes?.[f] && (
                  <p className="text-sm leading-7 text-ink">
                    {t.promiseNotes[f]}
                  </p>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="story-h" className="bg-soft py-16">
        <div className={`${box} grid gap-10 lg:grid-cols-2`}>
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h2 id="story-h" className={`${h2} mb-4`}>
              {t.storyTitle}
            </h2>
            <p className="max-w-md leading-8 text-ink">{t.storyText}</p>
            <SafeHtml
              html={s.about}
              className="mt-4 max-w-md leading-8 text-fg"
            />
          </div>
          <div>
            <h3 className="mb-4 text-lg font-bold">{t.stepsTitle}</h3>
            <ol className="space-y-4">
              {t.steps.map(([title, text], i) => (
                <li
                  key={title}
                  className="flex gap-4 border-b border-line pb-4"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand font-black text-on-brand">
                    {fa(i + 1)}
                  </span>
                  <div>
                    <h4 className="font-bold">{title}</h4>
                    <p className="mt-1 text-sm leading-7 text-ink">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {categories.length > 0 && (
        <section aria-labelledby="cat-h" className={`${box} py-16`}>
          <h2 id="cat-h" className={`${h2} mb-8`}>
            {t.categoriesTitle}
          </h2>
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-5">
            {categories.map((c) => (
              <li key={c.id}>
                <Link
                  to={`/products?category=${c.id}`}
                  className="group flex h-full flex-col items-center gap-3 rounded-3xl border border-line bg-card p-6 text-center transition-colors hover:border-brand active:translate-y-px"
                >
                  <CatIcon
                    name={c.icon}
                    size={34}
                    variant="Bulk"
                    className="text-brand"
                  />
                  <span className="font-bold">{c.name}</span>
                  {c.groups && (
                    <span className="text-xs text-ink">
                      {fa(c.groups.reduce((n, g) => n + g.items.length, 0))} نوع
                    </span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="faq-h" className="bg-soft py-16">
        <div className={`${box} max-w-3xl`}>
          <h2 id="faq-h" className={`${h2} mb-6`}>
            {t.faqTitle}
          </h2>
          <div className="divide-y divide-line rounded-3xl border border-line bg-card">
            {t.faq.map(([q, a]) => (
              <details key={q} className="group p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold">
                  {q}
                  <ArrowDown2
                    size={18}
                    className="shrink-0 text-brand transition-transform group-open:rotate-180"
                  />
                </summary>
                <p className="mt-3 leading-7 text-ink">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section
        id="contact"
        aria-labelledby="visit-h"
        className={`${box} grid gap-8 py-16 lg:grid-cols-2`}
      >
        <div>
          <h2 id="visit-h" className={`${h2} mb-6`}>
            {t.visitTitle}
          </h2>
          <address className="space-y-5 not-italic">
            {contact.map(([I, text, href, ltr], i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-soft text-brand">
                  <I size={22} variant="Bulk" />
                </span>
                {href ? (
                  <a
                    href={href}
                    dir={ltr ? "ltr" : undefined}
                    className="pt-2 hover:text-brand"
                  >
                    {text}
                  </a>
                ) : (
                  <p className="pt-2">{text}</p>
                )}
              </div>
            ))}
          </address>
        </div>
        <section className="relative isolate overflow-hidden rounded-[2rem] p-8 md:p-12">
  {/* عکس پس‌زمینه */}
  <img
    src={ctaBg}
    alt=""
    aria-hidden="true"
    className="absolute  inset-0 -z-20 h-full w-full object-cover object-center"
  />
  {/* لایه‌ی تیره‌کننده برای خوانایی متن */}
  <div
    aria-hidden="true"
    className="absolute inset-0 -z-10 bg-linear-to-l from-brand/60 via-brand/50 to-brand/40"
  />
  <div
    aria-hidden="true"
    className="absolute inset-0 -z-10 bg-linear-to-l from-black/50 via-black/30 to-black/15"
  />

  {/* دکوراسیون پس‌زمینه */}
  <div className="pointer-events-none absolute -top-24 -left-24 h-64 w-64 rounded-full bg-on-brand/10 blur-3xl" />
  <div className="pointer-events-none absolute -bottom-24 -right-16 h-56 w-56 rounded-full bg-soft/20 blur-3xl" />

  <div className="relative z-10 flex flex-col items-start gap-8 text-white md:flex-row md:items-center md:justify-between">
    <div className="max-w-xl">
      <span className="mb-4 inline-block rounded-full border border-on-brand/20 bg-on-brand/10 px-4 py-1 text-xs font-semibold tracking-wide">
        همین حالا شروع کنید
      </span>
      <h2 className="text-2xl font-black leading-snug text-on-brand md:text-4xl">
        {t.ctaTitle}
      </h2>
    </div>

    <Link
      to="/products"
      className="group inline-flex items-center gap-3 rounded-2xl bg-button/70 hover:bg-button/90 py-2 pl-3 pr-4 font-bold shadow-lg shadow-button/10 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0"
    >
      <span>  محصولات</span>
      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-soft/20 transition-transform duration-300 group-hover:-translate-x-1">
        <ArrowLeft size={18} />
      </span>
    </Link>
  </div>
</section>
      </section>
    </>
  );
}
