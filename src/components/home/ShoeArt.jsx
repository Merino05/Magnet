export default function ShoeArt({ src, alt = "", className = "" }) {
  if (src)
    return (
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={`object-contain ${className}`}
      />
    );
  return (
    <svg viewBox="0 0 120 70" aria-hidden="true" className={className}>
      <path
        fill="currentColor"
        d="M8 22q14 10 27-6l16 14q22 14 51 18 12 3 11 11H10q-6-16-2-37Z"
      />
      <path
        fill="currentColor"
        opacity=".35"
        d="M10 62h103q-2 7-10 7H18q-7 0-8-7Z"
      />
      <path stroke="#fff" strokeWidth="3" d="m50 34 7-7m3 13 7-7m4 12 6-6" />
    </svg>
  );
}
