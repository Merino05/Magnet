
import { Link } from "react-router-dom";

export default function ParrotButton({
  children = "Hover me",
  hoverText = children,
  to,
  className = "",
  ...props
}) {
  const content = (
    <>
      <span className="parrot-btn__bg" aria-hidden="true">
        <span className="parrot-btn__layers">
          <span className="parrot-btn__layer parrot-btn__layer--1 parrot-btn__layer--purple" />
          <span className="parrot-btn__layer parrot-btn__layer--2 parrot-btn__layer--turquoise" />
          <span className="parrot-btn__layer parrot-btn__layer--3 parrot-btn__layer--yellow" />
        </span>
      </span>
      <span className="parrot-btn__inner">
        <span className="parrot-btn__inner-static">{children}</span>
        <span className="parrot-btn__inner-hover" aria-hidden="true">
          {hoverText}
        </span>
      </span>
    </>
  );

  if (to) {
    return (
      <Link to={to} className={`parrot-btn ${className}`} {...props}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" className={`parrot-btn ${className}`} {...props}>
      {content}
    </button>
  );
}