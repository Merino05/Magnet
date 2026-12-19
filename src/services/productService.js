import api from "./apiClient";
import { withFallback } from "./withFallback";
import { adapt, toPage } from "../utils/adapters";
import products from "../data/mockProducts";
import categories from "../data/mockCategories";
// پارامترها هم‌نام با فیلترهای DRF (django-filter): search, category, has_discount, min_price, max_price, ordering
const mockList = ({ search, category, has_discount, min_price, max_price, ordering = "-created_at", page = 1, page_size = 12 } = {}) => {
  const all = products
    .filter((p) =>
      (!search || p.title.includes(search)) &&
      (!category || p.category === Number(category)) &&
      (!has_discount || p.old_price) &&
      (!min_price || p.price >= Number(min_price)) &&
      (!max_price || p.price <= Number(max_price)))
    .sort((a, b) => (ordering.endsWith("price") ? (ordering[0] === "-" ? b.price - a.price : a.price - b.price) : b.id - a.id));
  const start = (page - 1) * page_size;
  return {
    count: all.length,
    next: start + page_size < all.length ? page + 1 : null,
    previous: page > 1 ? page - 1 : null,
    results: all.slice(start, start + page_size),
  };
};
export default {
  list: async (params, signal) =>
    toPage(await withFallback(() => api.get("/products/", { params, signal }), () => mockList(params))),
  detail: async (slug, signal) =>
    adapt(await withFallback(() => api.get(`/products/${encodeURIComponent(slug)}/`, { signal }), () => products.find((p) => p.slug === slug) || null)),
  categories: async (signal) =>
    toPage(await withFallback(() => api.get("/categories/", { signal }), () => categories)).results,
};