import ui from "../data/ui";
export default function Products() {
  return (
    <section className="mx-auto max-w-6xl p-8 text-center">
      <h1 className="text-xl font-bold text-brand">محصولات</h1>
      <p className="mt-2 text-ink">{ui.soon}</p>
    </section>
  );
}
