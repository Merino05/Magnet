import products from "./mockProducts";
// داده‌ی نمونه‌ی جزئیات؛ با پر شدن فیلدهای مشابه از Django (description, sizes, images, specs) جایگزین می‌شود
export default function enrich(p) {
  if (!p) return null;
  const others = products
    .filter((x) => x.id !== p.id && x.image_url)
    .slice(p.id % 4, (p.id % 4) + 2);
  return {
    ...p,
    description:
      "<p>رویه‌ی تنفسی و زیره‌ی سبک برای راحتی در پیاده‌روی روزانه. پیش از ارسال بررسی و بسته‌بندی می‌شود.</p>",
    sizes: [39, 40, 41, 42, 43, 44, 45].map((size) => ({
      size,
      in_stock: !(p.id % 2 && size === 43),
    })),
    images: [p.image_url, ...others.map((x) => x.image_url)],
    specs: [
      ["کد محصول", `MG-${1000 + p.id}`],
      ["ضمانت", "اصالت کالا و ۷ روز بازگشت"],
      ["پرداخت", "امکان پرداخت در محل"],
    ],
    short_description: `${p.title}؛ سبک، راحت و مناسب استفاده‌ی روزانه.`,
  };
}
