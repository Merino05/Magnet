import banner from "../assets/modern-running-.png";
import shoe1 from '../assets/images.jpg';
import shoe2 from '../assets/images1.jpg';
import shoe3 from '../assets/images3.jpg';
import shoe4 from '../assets/Footwear.avif';
import shoe5 from '../assets/blog_shoe_craftsmanship_1797235971014.jpg';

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
  b(1, "hero", "قدم های متفاوت را امتحان کنید", "خرید مستقیم، سریع و امن", banner ," کالکشن جدید ۱۴۰۵","طراحی سبک، تنفسی و مقاوم"),
  b(2, "tile", "کتانی ورزشی", "برای هر روز دویدن",shoe1),
  b(3, "tile", "چرم مردانه", "استایل رسمی",shoe2),
  b(4, "tile", "کالکشن زنانه", "سبک و راحت",shoe3),
  b(5, "wide", "ست کامل زمستانی با تخفیف", "بوت و نیم‌بوت",shoe4),
  b(6, "wide", "آماده‌ی مدرسه", "کفش بچگانه",shoe5),
];
