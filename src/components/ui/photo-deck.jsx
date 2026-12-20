import * as React from "react";
import { Link } from "react-router-dom";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
  animate,
} from "motion/react";
import { ArrowLeft, ArrowRight, Tag } from "lucide-react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

/* ---------- شمارنده چرخان (Odometer) ---------- */
function Reel({ digit, lh }) {
  return (
    <span className="inline-block overflow-hidden align-top" style={{ height: lh }}>
      <motion.span
        className="flex flex-col"
        initial={false}
        animate={{ y: -digit * lh }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      >
        {Array.from({ length: 10 }).map((_, d) => (
          <span
            key={d}
            className="block text-center"
            style={{ height: lh, lineHeight: `${lh}px` }}
          >
            {d.toLocaleString("fa-IR")}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

function Odometer({ value, size = 15, pad = 2 }) {
  const lh = Math.round(size * 1.2);
  const chars = String(value).padStart(pad, "0").split("");
  return (
    <span
      dir="ltr"
      className="inline-flex tabular-nums"
      style={{ fontSize: size, height: lh }}
      role="img"
      aria-label={String(value)}
    >
      <span aria-hidden="true" className="inline-flex select-none">
        {chars.map((c, i) => (
          <Reel key={chars.length - i} digit={Number(c)} lh={lh} />
        ))}
      </span>
    </span>
  );
}

/* ---------- دک کارت‌های تخفیف ---------- */
const tilt = [-2.5, 3, -4, 2];

export function PhotoDeck({
  photos = [],
  heading = "پیشنهادهای شگفت‌انگیز امروز",
  className,
}) {
  const [order, setOrder] = React.useState(() => photos.map((_, i) => i));
  const [index, setIndex] = React.useState(0);
  const [leaving, setLeaving] = React.useState(null);
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-300, 0, 300], [-14, 0, 14]);
  const busy = React.useRef(false);
  const entering = React.useRef(false);

  React.useEffect(() => {
    setOrder(photos.map((_, i) => i));
    setIndex(0);
    x.set(0);
    setLeaving(null);
    busy.current = false;
  }, [photos, x]);

  const next = React.useCallback(
    (dir = 1) => {
      if (busy.current || photos.length < 2) return;
      busy.current = true;
      const top = order[0];
      setLeaving({ id: top, dir });
      animate(x, dir * 520, { duration: 0.5, ease: [0.42, 0, 1, 1] }).then(() => {
        setOrder((o) => [...o.slice(1), o[0]]);
        setIndex((i) => (i + 1) % photos.length);
        x.set(0);
        setLeaving(null);
        busy.current = false;
      });
    },
    [order, photos.length, x],
  );

  const prev = React.useCallback(() => {
    if (busy.current || photos.length < 2) return;
    busy.current = true;
    entering.current = true;
    setLeaving({ id: order[order.length - 1], dir: -1 });
    setOrder((o) => [o[o.length - 1], ...o.slice(0, -1)]);
    setIndex((i) => (i - 1 + photos.length) % photos.length);
  }, [order, photos.length]);

  React.useLayoutEffect(() => {
    if (!entering.current) return;
    entering.current = false;
    x.set(-520);
    animate(x, 0, { duration: 0.65, ease: [0.16, 1, 0.3, 1] }).then(() => {
      setLeaving(null);
      busy.current = false;
    });
  }, [order, x]);

  if (!photos.length) return null;

  const onDragEnd = (_, info) => {
    const { x: dx } = info.offset;
    const v = info.velocity.x;
    const flick =
      Math.abs(v) > 600 &&
      Math.abs(dx) > 40 &&
      Math.sign(v) === Math.sign(dx);
    if (Math.abs(dx) > 120 || flick) next(dx > 0 ? 1 : -1);
    else animate(x, 0, { type: "spring", stiffness: 420, damping: 32 });
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      next(-1);
    }
    if (e.key === "ArrowRight") {
      e.preventDefault();
      prev();
    }
  };

  const current = photos[order[0]] || photos[0];
  const visible = order.slice(0, 4);

  return (
    <div
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label={heading}
      onKeyDown={onKeyDown}
      className={cn(
        "relative grid w-full grid-cols-1 items-center gap-10 overflow-hidden rounded-3xl border border-white/10 bg-[#0b0a10] p-6 text-white outline-none focus-visible:ring-2 focus-visible:ring-brand md:grid-cols-[1.1fr_0.9fr] md:px-12 md:py-10",
        className,
      )}
    >
      {/* نورهای پس‌زمینه هماهنگ با هدر صفحه اصلی */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 size-80 rounded-full bg-brand/25 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-10 size-80 rounded-full bg-button/20 blur-[120px]"
      />

      {/* ستون متن */}
      <div className="relative z-10 flex h-full flex-col justify-between gap-8 md:py-2">
        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-bold text-[#c5b9f5]">
          <Tag className="size-3.5 text-button" />
          {heading}
        </span>

        <div className="min-h-[210px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={order[0]}
              initial="hidden"
              animate="show"
              exit="exit"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.06 } },
                exit: {},
              }}
            >
              {current.badge && (
                <motion.span
                  className="mb-3 inline-block rounded-full bg-button px-3 py-1 text-xs font-bold text-white"
                  variants={{
                    hidden: { opacity: 0, y: 8 },
                    show: { opacity: 1, y: 0 },
                    exit: { opacity: 0 },
                  }}
                >
                  {current.badge}
                </motion.span>
              )}

              <div className="overflow-hidden pb-1">
                <motion.h2
                  className="text-[clamp(26px,3.2vw,42px)] font-black leading-[1.2] text-white"
                  variants={{
                    hidden: { y: "100%" },
                    show: {
                      y: "0%",
                      transition: { duration: 0.65, ease: [0.42, 0, 0, 1] },
                    },
                    exit: {
                      y: "-100%",
                      transition: { duration: 0.25, ease: [0.42, 0, 1, 1] },
                    },
                  }}
                >
                  {current.title}
                </motion.h2>
              </div>

              <motion.p
                className="mt-3 text-base font-bold text-[#c5b9f5]"
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  show: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.55, ease: [0.42, 0, 0, 1] },
                  },
                  exit: { opacity: 0, transition: { duration: 0.2 } },
                }}
              >
                {current.place}
              </motion.p>

              {current.note && (
                <motion.p
                  className="mt-2 max-w-[40ch] text-sm leading-7 text-white/65"
                  variants={{
                    hidden: { opacity: 0, y: 12 },
                    show: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.55, ease: [0.42, 0, 0, 1] },
                    },
                    exit: { opacity: 0, transition: { duration: 0.2 } },
                  }}
                >
                  {current.note}
                </motion.p>
              )}

              {current.to && (
                <motion.div
                  className="mt-5"
                  variants={{
                    hidden: { opacity: 0, y: 10 },
                    show: { opacity: 1, y: 0 },
                    exit: { opacity: 0 },
                  }}
                >
                  <Link
                    to={current.to}
                    className="inline-flex items-center gap-2 rounded-full bg-button px-5 py-2.5 text-xs font-bold text-white transition-transform hover:scale-105"
                  >
                    مشاهده و خرید محصول
                    <ArrowLeft className="size-4" />
                  </Link>
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* کنترلر و شمارنده */}
        <div className="flex items-center justify-between gap-6">
          <div className="flex items-center gap-1.5 text-sm text-white">
            <Odometer value={index + 1} />
            <span className="text-white/35">/</span>
            <span className="tabular-nums text-white/45">
              {String(photos.length)
                .padStart(2, "0")
                .replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d])}
            </span>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="محصول قبلی"
              className="grid size-11 place-items-center rounded-xl border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <ArrowRight className="size-[18px]" strokeWidth={1.8} />
            </button>
            <button
              type="button"
              onClick={() => next(-1)}
              aria-label="محصول بعدی"
              className="grid size-11 place-items-center rounded-xl bg-brand text-white transition-colors hover:bg-button"
            >
              <ArrowLeft className="size-[18px]" strokeWidth={1.8} />
            </button>
          </div>
        </div>
      </div>

      {/* ستون دک کارت‌ها */}
      <div
        dir="ltr"
        className="relative z-10 mx-auto my-4 aspect-[4/5] w-full max-w-[320px] select-none"
      >
        {visible
          .slice()
          .reverse()
          .map((id) => {
            const depth = visible.indexOf(id);
            const isTop = depth === 0;
            const p = photos[id];
            return (
              <motion.div
                key={id}
                className={cn("absolute inset-0", !isTop && "pointer-events-none")}
                style={{ zIndex: 10 - depth }}
                initial={false}
                animate={{
                  scale: 1 - depth * 0.045,
                  y: depth * -16,
                  rotate: isTop ? 0 : tilt[depth % tilt.length],
                  opacity: depth > 2 ? 0 : 1,
                }}
                transition={{ duration: 0.7, ease: [0.42, 0, 0, 1] }}
              >
                <motion.div
                  className={cn(
                    "relative h-full w-full overflow-hidden rounded-2xl border-[6px] border-white bg-[#f6f6f4] shadow-2xl",
                    isTop && "cursor-grab touch-pan-y active:cursor-grabbing",
                  )}
                  style={isTop ? { x, rotate } : undefined}
                  drag={isTop && !leaving ? "x" : false}
                  dragMomentum={false}
                  onDragEnd={isTop ? onDragEnd : undefined}
                >
                  <img
                    src={p.src}
                    alt={p.title}
                    draggable={false}
                    className="h-full w-full rounded-lg object-cover"
                  />
                </motion.div>
              </motion.div>
            );
          })}
      </div>
    </div>
  );
}

export default PhotoDeck;