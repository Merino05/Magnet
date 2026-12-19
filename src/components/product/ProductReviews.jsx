import { useEffect, useMemo, useState } from "react";
import {
  Star1,
  User,
  Like1,
  Dislike,
  Send2,
  MessageText,
  Verify,
  TickCircle,
  Calendar,
} from "iconsax-reactjs";
import productService from "../../services/productService";
import useAuth from "../../hooks/useAuth";
import { formatDate } from "../../utils/format";

const FIT_OPTIONS = [
  ["small", "کمی کوچک"],
  ["true", "متناسب با سایز استاندارد"],
  ["large", "کمی بزرگ"],
];

const FIT_LABELS = Object.fromEntries(FIT_OPTIONS);

const SORTS = [
  ["newest", "جدیدترین"],
  ["highest", "بیشترین امتیاز"],
  ["helpful", "مفیدترین"],
];

const storageKey = (slug) => `magnet_reviews_${slug}`;
const votesKey = (slug) => `magnet_review_votes_${slug}`;

const readJson = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const writeJson = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* حافظه مرورگر در دسترس نیست */
  }
};

function Stars({ value = 0, size = 16 }) {
  const rounded = Math.round(Number(value) || 0);
  return (
    <span
      className="inline-flex items-center gap-0.5"
      aria-label={`${value.toLocaleString("fa-IR")} از ۵ ستاره`}
    >
      {[1, 2, 3, 4, 5].map((n) => (
        <Star1
          key={n}
          size={size}
          variant={n <= rounded ? "Bold" : "Outline"}
          className={n <= rounded ? "text-amber-400" : "text-line"}
        />
      ))}
    </span>
  );
}

const normalize = (r, i) => ({
  id: r.id ?? `rev-${i}`,
  author: r.author || r.userName || r.username || "کاربر مگنت",
  rating: Math.min(5, Math.max(1, Number(r.rating) || 5)),
  title: r.title || "",
  body: r.body || r.text || r.comment || "",
  createdAt: r.createdAt || r.created_at || new Date().toISOString(),
  recommended: r.recommended ?? true,
  fit: r.fit || "",
  verified: Boolean(r.verified ?? r.isVerified ?? r.is_verified),
  helpful: Number(r.helpful ?? r.likes ?? 0) || 0,
});

export default function ProductReviews({ product, onCountChange }) {
  const { user } = useAuth();
  const slug = product?.slug || String(product?.id || "item");

  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [votes, setVotes] = useState(() => readJson(votesKey(slug), {}));
  const [sort, setSort] = useState("newest");
  const [showForm, setShowForm] = useState(false);

  // فرم ثبت نظر
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [author, setAuthor] = useState(user?.username || "");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [recommended, setRecommended] = useState(true);
  const [fit, setFit] = useState("true");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    if (user?.username && !author) setAuthor(user.username);
  }, [user?.username]);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setVotes(readJson(votesKey(slug), {}));

    const fromProduct = (product?.comments || product?.reviews || []).map(
      normalize,
    );
    const localSaved = readJson(storageKey(slug), []).map(normalize);

    productService
      .comments(slug, controller.signal)
      .then((remote) => {
        if (controller.signal.aborted) return;
        const base =
          remote && remote.length > 0 ? remote.map(normalize) : fromProduct;
        const seen = new Set(base.map((x) => x.id));
        const merged = [
          ...localSaved.filter((x) => !seen.has(x.id)),
          ...base,
        ];
        setReviews(merged);
      })
      .catch(() => {
        if (controller.signal.aborted) return;
        const seen = new Set(fromProduct.map((x) => x.id));
        setReviews([
          ...localSaved.filter((x) => !seen.has(x.id)),
          ...fromProduct,
        ]);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [slug, product?.comments, product?.reviews]);

  useEffect(() => {
    onCountChange?.(reviews.length);
  }, [reviews.length, onCountChange]);

  const stats = useMemo(() => {
    const count = reviews.length;
    if (!count) return { count: 0, avg: 0, dist: [5, 4, 3, 2, 1].map((s) => ({ s, n: 0, pct: 0 })) };
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    const avg = sum / count;
    const dist = [5, 4, 3, 2, 1].map((s) => {
      const n = reviews.filter((r) => Math.round(r.rating) === s).length;
      return { s, n, pct: Math.round((n / count) * 100) };
    });
    return { count, avg, dist };
  }, [reviews]);

  const sorted = useMemo(() => {
    const list = [...reviews];
    if (sort === "highest") return list.sort((a, b) => b.rating - a.rating);
    if (sort === "helpful") {
      return list.sort(
        (a, b) =>
          b.helpful + (votes[b.id] ? 1 : 0) - (a.helpful + (votes[a.id] ? 1 : 0)),
      );
    }
    return list.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  }, [reviews, sort, votes]);

  const toggleHelpful = (id) => {
    const next = { ...votes, [id]: !votes[id] };
    setVotes(next);
    writeJson(votesKey(slug), next);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanBody = body.trim();
    if (cleanBody.length < 5) {
      setFeedback({ err: true, text: "لطفاً حداقل ۵ کاراکتر برای نظر خود بنویسید." });
      return;
    }

    setSubmitting(true);
    setFeedback(null);

    const payload = {
      id: `local-${Date.now()}`,
      author: author.trim() || user?.username || "کاربر مگنت",
      rating,
      title: title.trim(),
      body: cleanBody,
      recommended,
      fit,
      verified: Boolean(user),
      helpful: 0,
      createdAt: new Date().toISOString(),
    };

    try {
      const created = await productService.addComment(slug, {
        author: payload.author,
        rating: payload.rating,
        title: payload.title,
        body: payload.body,
        recommended: payload.recommended,
        fit: payload.fit,
      });
      const entry = normalize(created?.id ? created : payload);
      setReviews((prev) => [entry, ...prev]);

      if (String(entry.id).startsWith("local-")) {
        const localSaved = readJson(storageKey(slug), []);
        writeJson(storageKey(slug), [entry, ...localSaved]);
      }

      setTitle("");
      setBody("");
      setRating(5);
      setRecommended(true);
      setFit("true");
      setShowForm(false);
      setFeedback({ err: false, text: "نظر شما با موفقیت ثبت شد." });
    } catch {
      setFeedback({ err: true, text: "ثبت نظر انجام نشد. دوباره تلاش کنید." });
    } finally {
      setSubmitting(false);
    }
  };

  const activeStar = hoverRating || rating;

  return (
    <div className="mx-auto w-full max-w-4xl space-y-6">
      <div className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
        {/* خلاصه امتیازها */}
        <aside className="h-fit rounded-3xl border border-line bg-card p-5 shadow-card">
          <div className="text-center">
            <p className="text-4xl font-black text-fg">
              {stats.count ? stats.avg.toLocaleString("fa-IR", { maximumFractionDigits: 1 }) : "۰"}
              <span className="ms-1 text-sm font-normal text-ink">از ۵</span>
            </p>
            <div className="mt-2 flex justify-center">
              <Stars value={stats.avg} size={20} />
            </div>
            <p className="mt-1 text-xs text-ink">
              بر اساس {stats.count.toLocaleString("fa-IR")} نظر
            </p>
          </div>

          <ul className="mt-5 space-y-2.5 text-xs">
            {stats.dist.map(({ s, n, pct }) => (
              <li key={s} className="flex items-center gap-2">
                <span className="w-4 text-center font-bold text-ink">
                  {s.toLocaleString("fa-IR")}
                </span>
                <Star1 size={14} variant="Bold" className="shrink-0 text-amber-400" />
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-soft">
                  <div
                    className="h-full rounded-full bg-brand transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <span className="w-6 text-left text-ink">
                  {n.toLocaleString("fa-IR")}
                </span>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => {
              setShowForm((v) => !v);
              setFeedback(null);
            }}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-button px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand active:translate-y-px"
          >
            <MessageText size={18} />
            {showForm ? "بستن فرم نظر" : "ثبت نظر جدید"}
          </button>
        </aside>

        {/* فرم و لیست نظرات */}
        <div className="space-y-5">
          {feedback && (
            <p
              role="status"
              className={`flex items-center gap-2 rounded-2xl border px-4 py-3 text-sm ${
                feedback.err
                  ? "border-button/30 bg-button/10 text-button"
                  : "border-brand/30 bg-soft text-brand"
              }`}
            >
              {!feedback.err && <TickCircle size={18} className="shrink-0" />}
              {feedback.text}
            </p>
          )}

          {showForm && (
            <form
              onSubmit={handleSubmit}
              className="space-y-4 rounded-3xl border border-line bg-card p-5 shadow-card"
            >
              <h3 className="text-base font-black">دیدگاه خود را بنویسید</h3>

              {/* انتخاب امتیاز ستاره‌ای */}
              <div>
                <span className="mb-1.5 block text-sm font-bold">
                  امتیاز شما
                </span>
                <div
                  role="radiogroup"
                  aria-label="امتیاز از ۱ تا ۵"
                  className="inline-flex items-center gap-1"
                  onMouseLeave={() => setHoverRating(0)}
                >
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      role="radio"
                      aria-checked={rating === n}
                      aria-label={`${n.toLocaleString("fa-IR")} ستاره`}
                      onMouseEnter={() => setHoverRating(n)}
                      onClick={() => setRating(n)}
                      className="rounded-lg p-1 transition-transform hover:scale-110"
                    >
                      <Star1
                        size={26}
                        variant={n <= activeStar ? "Bold" : "Outline"}
                        className={
                          n <= activeStar ? "text-amber-400" : "text-line"
                        }
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block text-sm">
                  <span className="mb-1 block font-bold">نام نمایشی</span>
                  <input
                    type="text"
                    maxLength={40}
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="مثلاً سارا محمدی"
                    className="w-full rounded-xl border border-line bg-surface px-3 py-2 text-sm text-fg placeholder:text-ink/60"
                  />
                </label>

                <label className="block text-sm">
                  <span className="mb-1 block font-bold">
                    عنوان نظر (اختیاری)
                  </span>
                  <input
                    type="text"
                    maxLength={60}
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="مثلاً سبک و راحت"
                    className="w-full rounded-xl border border-line bg-surface px-3 py-2 text-sm text-fg placeholder:text-ink/60"
                  />
                </label>
              </div>

              <label className="block text-sm">
                <span className="mb-1 block font-bold">متن نظر</span>
                <textarea
                  rows={4}
                  required
                  maxLength={600}
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  placeholder="تجربه خود را درباره کیفیت، راحتی و سایز این کفش بنویسید..."
                  className="w-full resize-y rounded-xl border border-line bg-surface px-3 py-2.5 text-sm leading-7 text-fg placeholder:text-ink/60"
                />
              </label>

              <div className="grid gap-4 sm:grid-cols-2">
                <fieldset>
                  <legend className="mb-1.5 text-sm font-bold">
                    آیا این محصول را پیشنهاد می‌کنید؟
                  </legend>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      aria-pressed={recommended}
                      onClick={() => setRecommended(true)}
                      className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition-colors ${
                        recommended
                          ? "border-emerald-500 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                          : "border-line bg-surface text-ink"
                      }`}
                    >
                      <Like1 size={16} />
                      بله، پیشنهاد می‌کنم
                    </button>
                    <button
                      type="button"
                      aria-pressed={!recommended}
                      onClick={() => setRecommended(false)}
                      className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition-colors ${
                        !recommended
                          ? "border-button bg-button/10 text-button"
                          : "border-line bg-surface text-ink"
                      }`}
                    >
                      <Dislike size={16} />
                      خیر
                    </button>
                  </div>
                </fieldset>

                <fieldset>
                  <legend className="mb-1.5 text-sm font-bold">
                    تناسب سایز
                  </legend>
                  <div className="flex flex-wrap gap-1.5">
                    {FIT_OPTIONS.map(([val, label]) => (
                      <button
                        key={val}
                        type="button"
                        aria-pressed={fit === val}
                        onClick={() => setFit(val)}
                        className={`rounded-xl border px-2.5 py-2 text-xs transition-colors ${
                          fit === val
                            ? "border-brand bg-soft font-bold text-brand"
                            : "border-line bg-surface text-ink"
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </fieldset>
              </div>

              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-xl bg-soft px-4 py-2 text-sm text-ink hover:text-fg"
                >
                  انصراف
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-xl bg-button px-5 py-2 text-sm font-bold text-white transition-colors hover:bg-brand disabled:opacity-50"
                >
                  <Send2 size={16} />
                  {submitting ? "در حال ارسال..." : "ارسال نظر"}
                </button>
              </div>
            </form>
          )}

          {/* مرتب‌سازی */}
          {reviews.length > 0 && (
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-sm font-bold text-fg">
                دیدگاه کاربران ({reviews.length.toLocaleString("fa-IR")})
              </h3>
              <label className="flex items-center gap-2 text-xs text-ink">
                مرتب‌سازی:
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="rounded-full border border-line bg-card px-3 py-1.5 text-fg"
                >
                  {SORTS.map(([k, l]) => (
                    <option key={k} value={k}>
                      {l}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          )}

          {/* وضعیت بارگذاری */}
          {loading && (
            <div className="space-y-3" aria-busy="true">
              {[1, 2].map((i) => (
                <div
                  key={i}
                  className="h-28 animate-pulse rounded-2xl bg-soft"
                />
              ))}
            </div>
          )}

          {/* حالت خالی */}
          {!loading && sorted.length === 0 && (
            <div className="flex flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-line bg-card px-6 py-12 text-center">
              <span className="grid size-14 place-items-center rounded-2xl bg-soft text-brand">
                <MessageText size={28} variant="Bulk" />
              </span>
              <p className="font-bold">هنوز نظری برای این محصول ثبت نشده است.</p>
              <p className="max-w-sm text-xs leading-6 text-ink">
                اگر تجربه استفاده از این کفش را دارید، اولین نفری باشید که دیدگاه خود را به اشتراک می‌گذارد.
              </p>
              {!showForm && (
                <button
                  type="button"
                  onClick={() => setShowForm(true)}
                  className="mt-1 rounded-xl bg-soft px-5 py-2 text-sm font-bold text-brand transition-colors hover:bg-brand hover:text-white"
                >
                  نوشتن اولین نظر
                </button>
              )}
            </div>
          )}

          {/* لیست کارت‌های نظر */}
          {!loading && sorted.length > 0 && (
            <ul className="space-y-4">
              {sorted.map((r) => {
                const liked = Boolean(votes[r.id]);
                const likeCount = r.helpful + (liked ? 1 : 0);
                return (
                  <li
                    key={r.id}
                    className="rounded-3xl border border-line bg-card p-5 shadow-card"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="grid size-9 place-items-center rounded-full bg-soft text-brand">
                          <User size={18} variant="Bulk" />
                        </span>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-sm font-bold text-fg">
                              {r.author}
                            </span>
                            {r.verified && (
                              <span className="inline-flex items-center gap-0.5 rounded-full bg-soft px-2 py-0.5 text-[11px] font-medium text-brand">
                                <Verify size={12} variant="Bold" />
                                خریدار
                              </span>
                            )}
                          </div>
                          <p className="flex items-center gap-1 text-[11px] text-ink">
                            <Calendar size={12} />
                            {formatDate(r.createdAt)}
                          </p>
                        </div>
                      </div>
                      <Stars value={r.rating} size={16} />
                    </div>

                    {r.title && (
                      <h4 className="mt-3 text-sm font-bold text-fg">
                        {r.title}
                      </h4>
                    )}
                    <p className="mt-2 whitespace-pre-line text-sm leading-7 text-fg/90">
                      {r.body}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3 text-xs">
                      <div className="flex flex-wrap items-center gap-3">
                        <span
                          className={`inline-flex items-center gap-1 font-medium ${
                            r.recommended
                              ? "text-emerald-600 dark:text-emerald-400"
                              : "text-button"
                          }`}
                        >
                          {r.recommended ? (
                            <>
                              <Like1 size={14} variant="Bold" />
                              خرید این محصول را پیشنهاد می‌کنم
                            </>
                          ) : (
                            <>
                              <Dislike size={14} variant="Bold" />
                              خرید را پیشنهاد نمی‌کنم
                            </>
                          )}
                        </span>
                        {FIT_LABELS[r.fit] && (
                          <span className="text-ink">
                            سایز: <b className="text-fg">{FIT_LABELS[r.fit]}</b>
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        aria-pressed={liked}
                        onClick={() => toggleHelpful(r.id)}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 transition-colors ${
                          liked
                            ? "border-brand bg-soft font-bold text-brand"
                            : "border-line text-ink hover:border-brand hover:text-brand"
                        }`}
                      >
                        <Like1 size={14} variant={liked ? "Bold" : "Outline"} />
                        مفید بود ({likeCount.toLocaleString("fa-IR")})
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}