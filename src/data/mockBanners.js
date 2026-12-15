import woman from '../assets/women.png';
const b = (id, position, title, subtitle,imageUrl,cardtitle,description) => ({
  id,
  position,
  title,
  subtitle,
  imageUrl,
  link: "/products",
  cardtitle,
  description
});
export default [
  b(1, "hero", "قدم‌های متفاوت را امتحان کنید", "خرید مستقیم، سریع و امن", woman ," کالکشن جدید ۱۴۰۵","طراحی سبک، تنفسی و مقاوم"),
  b(2, "tile", "کتانی ورزشی", "برای هر روز دویدن"),
  b(3, "tile", "چرم مردانه", "استایل رسمی"),
  b(4, "tile", "کالکشن زنانه", "سبک و راحت"),
  b(5, "wide", "ست کامل زمستانی با تخفیف", "بوت و نیم‌بوت"),
  b(6, "wide", "آماده‌ی مدرسه", "کفش بچگانه"),
];
