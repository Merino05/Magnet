
export default function NewtonsCradleLoader({
  size = 50,
  color,
  label = "در حال بارگذاری...",
  className = "",
}) {
  return (
    <div
        dir="ltr"
        aria-hidden="true"
        className="magnet-cradle"
        style={{
          "--cradle-size": typeof size === "number" ? `${size}px` : size,
          ...(color ? { "--cradle-color": color } : {}),
        }}
      >
      <div
        dir="ltr"
        aria-hidden="true"
        className="magnet-cradle"
        style={{
          "--cradle-size": typeof size === "number" ? `${size}px` : size,
          "--cradle-color": color,
        }}
      >
        <div className="magnet-cradle__dot" />
        <div className="magnet-cradle__dot" />
        <div className="magnet-cradle__dot" />
        <div className="magnet-cradle__dot" />
      </div>
      <span className="sr-only">{label}</span>
    </div>
  );
}