import { Link } from "react-router-dom";
import { Calendar, Clock, ArrowLeft } from "iconsax-reactjs";
import { formatDate } from "../../utils/format";

export default function BlogCard({ post }) {
  const slug = post.slug || post.id;

  return (
    <article className="magnet-blog-card group">
      <div className="magnet-blog-card__wrapper">
        <Link
          to={`/blog/${slug}`}
          className="magnet-blog-card__image block"
          aria-label={post.title}
        >
          <img
            src={post.imageUrl}
            alt={post.title}
            loading="lazy"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        <div className="magnet-blog-card__content text-right">
          <div className="flex items-center justify-between gap-2 text-[11px] text-ink">
            <span className="inline-flex items-center gap-1">
              <Calendar size={13} />
              {formatDate(post.createdAt)}
            </span>
            {post.readTime && (
              <span className="inline-flex items-center gap-1">
                <Clock size={13} />
                {post.readTime} مطالعه
              </span>
            )}
          </div>

          <h3 className="line-clamp-2 text-sm font-black leading-6 text-fg transition-colors group-hover:text-brand">
            <Link to={`/blog/${slug}`}>{post.title}</Link>
          </h3>

          <p className="line-clamp-2 text-xs leading-5 text-ink">
            {post.excerpt}
          </p>
        </div>

        <Link
          to={`/blog/${slug}`}
          className="magnet-blog-card__btn flex items-center justify-center gap-2 text-xs"
        >
          <span>مطالعه مقاله</span>
          <ArrowLeft size={15} />
        </Link>
      </div>

      {post.category && (
        <span className="magnet-blog-card__tag">{post.category}</span>
      )}
    </article>
  );
}