import api from "./apiClient";
import { withFallback } from "./withFallback";
import { adapt, toPage } from "../utils/adapters";
import products from "../data/mockProducts";
import categories from "../data/mockCategories";
const mockList = ({ search, category, page = 1, page_size = 12 } = {}) => {
  const all = products.filter(
    (p) =>
      (!search || p.title.includes(search)) &&
      (!category || p.category === Number(category)),
  );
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
    toPage(
      await withFallback(
        () => api.get("/products/", { params, signal }),
        () => mockList(params),
      ),
    ),
  detail: async (slug, signal) =>
    adapt(
      await withFallback(
        () => api.get(`/products/${encodeURIComponent(slug)}/`, { signal }),
        () => products.find((p) => p.slug === slug) || null,
      ),
    ),
  categories: async (signal) =>
    toPage(
      await withFallback(
        () => api.get("/categories/", { signal }),
        () => categories,
      ),
    ).results,
};
