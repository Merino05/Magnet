export const formatPrice = (n) =>
  `${new Intl.NumberFormat("fa-IR").format(Number(n) || 0)} تومان`;
export const formatDate = (d) =>
  d && !isNaN(new Date(d))
    ? new Intl.DateTimeFormat("fa-IR").format(new Date(d))
    : "";
export const toEnDigits = (s) =>
  String(s).replace(/[۰-۹]/g, (d) => "۰۱۲۳۴۵۶۷۸۹".indexOf(d));
export const safeHref = (u) =>
  /^(https?:\/\/|\/(?!\/))/i.test(u || "") ? u : "/";
