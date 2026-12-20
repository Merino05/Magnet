import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Calendar,
  Clock,
  User,
  Share,
  TickCircle,
  ArrowRight,
  Tag,
} from "iconsax-reactjs";
import siteService from "../services/siteService";
import useFetch from "../hooks/useFetchWithFallback";
import BlogCard from "../components/blog/BlogCard";
import SafeHtml from "../components/common/SafeHtml";
import LoadingSkeleton from "../components/common/LoadingSkeleton";
import { formatDate } from "../utils/format";
import ui from "../data/ui";

export default function BlogDetail() {
  const { slug } = useParams();
  const [copied, setCopied] = useState(false);

  const { data: post, loading, error } = useFetch(
    (s) => siteService.postDetail(slug, s),
    null,
    [slug],
  );
  const allPosts = useFetch((s) => siteService.posts({}, s), []);

  if (loading) return <LoadingSkeleton rows={5} />;
  if (error && error.status !== 404)
    return (
      <p role="alert" className="py-20 text-center">
        {ui.error}
      </p>
    );
  if (!post)
    return (
      <div className="py-20 text-center">
        <h1 className="text-2xl font-black">مقاله پیدا نشد</h1>
        <Link
          to="/blog"
          className="mt-4 inline-block rounded-xl bg-soft px-5 py-2 text-sm font-bold text-brand"
        >
          بازگشت به وبلاگ
        </Link>
      </div>
    );

  const related = allPosts.data.filter((p) => p.id !== post.id).slice(0, 3);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      /* دسترسی کلیپ‌بورد در دسترس نیست */
    }
  };

  return (
    <div className="mx-auto max-w-[1180px] space-y-12 px-4 py-8 pb-24 xl:px-0">
      <article className="mx-auto max-w-3xl space-y-6">
        <nav aria-label="مسیر صفحه" className="text-xs text-ink">
          <Link to="/" className="hover:text-brand">
            خانه
          </Link>{" "}
          /{" "}
          <Link to="/blog" className="hover:text-brand">
            وبلاگ
          </Link>{" "}
          / {post.title}
        </nav>

        <header className="space-y-4">
          {post.category && (
            <span className="inline-block rounded-xl bg-soft px-3.5 py-1.5 text-xs font-bold text-brand">
              {post.category}
            </span>
          )}

          <h1 className="text-2xl font-black leading-[1.35] text-fg md:text-4xl">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center justify-between gap-4 border-y border-line py-3.5 text-xs text-ink">
            <div className="flex flex-wrap items-center gap-4">
              {post.author && (
                <span className="inline-flex items-center gap-1.5 font-medium text-fg">
                  <User size={15} variant="Bulk" className="text-brand" />
                  {post.author}
                </span>
              )}
              <span className="inline-flex items-center gap-1.5">
                <Calendar size={15} />
                {formatDate(post.createdAt)}
              </span>
              {post.readTime && (
                <span className="inline-flex items-center gap-1.5">
                  <Clock size={15} />
                  {post.readTime} مطالعه
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 rounded-xl bg-soft px-3.5 py-1.5 font-bold text-brand transition-colors hover:bg-brand hover:text-white"
            >
              {copied ? (
                <>
                  <TickCircle size={15} />
                  لینک کپی شد
                </>
              ) : (
                <>
                  <Share size={15} />
                  اشتراک‌گذاری
                </>
              )}
            </button>
          </div>
        </header>

        {post.imageUrl && (
          <div className="overflow-hidden rounded-xl border border-line bg-card shadow-card">
            <img
              src={post.imageUrl}
              alt={post.title}
              className="max-h-[440px] w-full object-cover"
            />
          </div>
        )}

        {post.excerpt && (
          <p className="rounded-xl border-r-4 border-brand bg-soft p-4 text-sm font-medium leading-7 text-fg">
            {post.excerpt}
          </p>
        )}

        <SafeHtml
          html={post.content || `<p>${post.excerpt || ""}</p>`}
          className="space-y-4 text-base leading-8 text-fg/90 [&_h3]:pt-3 [&_h3]:text-lg [&_h3]:font-black [&_h3]:text-fg"
        />

        {post.tags?.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 border-t border-line pt-6">
            <Tag size={16} className="text-brand" />
            {post.tags.map((t) => (
              <Link
                key={t}
                to={`/blog?q=${encodeURIComponent(t)}`}
                className="rounded-xl border border-line bg-card px-3 py-1 text-xs text-ink transition-colors hover:border-brand hover:text-brand"
              >
                #{t}
              </Link>
            ))}
          </div>
        )}

        <div className="pt-2">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 rounded-xl bg-soft px-4 py-2 text-xs font-bold text-brand hover:bg-brand hover:text-white"
          >
            <ArrowRight size={15} />
            بازگشت به همه مقالات
          </Link>
        </div>
      </article>

      {related.length > 0 && (
        <section aria-labelledby="rel-blog-h" className="space-y-5 border-t border-line pt-8">
          <h2 id="rel-blog-h" className="text-xl font-black">
            مقالات مرتبط
          </h2>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <li key={p.id}>
                <BlogCard post={p} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}