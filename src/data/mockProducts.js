import shoe from "../assets/about-shoe.webp";
import shoe1 from '../assets/shoe_chelsea_boot_1797235968751.jpg';
import shoe2 from '../assets/shoe_leather_sneaker_1797235968421.jpg';
import shoe3 from '../assets/shoe_penny_loafer_1797235968875.jpg';
import shoe4 from '../assets/39.avif';
import shoe5 from '../assets/shoe_runner_performance_1797235969097.jpg';
const rows = [
  ["کتانی رانینگ ایرفلکس", 4, 2450000, 2900000,shoe],
  ["کفش چرم آکسفورد", 1, 3200000,shoe1],
  ["کتانی زنانه کلاسیک", 2, 1980000, 2400000,shoe2],
  ["کتانی بچگانه رنگی", 3, 1150000,shoe3],
  ["نیم‌بوت چرم مردانه", 1, 3850000, 4600000,shoe4],
  ["کالج زنانه طبی", 2, 1750000,shoe5],
  ["کفش کوهنوردی تریل", 4, 4200000, 4900000,shoe],
  ["صندل بچگانه", 3, 780000, 950000,shoe5],
];
export default rows.map(([title, category, price, old,image_url], i) => ({
  id: i + 1,
  title,
  slug: `p${i + 1}`,
  category,
  price,
  old_price: old ?? null,
  image_url,
  is_active: true,
  created_at: "2026-12-01T10:00:00Z",
}));
