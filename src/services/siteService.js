import api from "./apiClient";
import { withFallback } from "./withFallback";
import { API_ORIGIN } from "../config/env";
import { adapt, toPage } from "../utils/adapters";
import site from "../data/siteConfig";
import banners from "../data/mockBanners";
import home from "../data/mockHome";
import aboutPage from "../data/aboutPage";
import blogPosts from "../data/mockBlog";
export default {
  settings: async (signal) => ({
    ...site,
    ...adapt(
      await withFallback(
        () => api.get("/site-settings/", { signal }),
        () => site,
      ),
    ),
  }),
  home: async (signal) =>
    adapt(
      await withFallback(
        () => api.get("/home-content/", { signal }),
        () => home,
      ),
    ),
  about: async (signal) =>
    adapt(
      await withFallback(
        () => api.get("/about/", { signal }),
        () => aboutPage,
      ),
    ),
  banners: async (signal) =>
    toPage(
      await withFallback(
        () => api.get("/banners/", { signal }),
        () => banners,
      ),
    ).results,
    posts: async (params, signal) => {
    if (!API_ORIGIN) return adapt(blogPosts);
    return toPage(
      await withFallback(
        () => api.get("/blog/", { params, signal }),
        () => blogPosts,
      ),
    ).results;
  },
  postDetail: async (slug, signal) => {
    const findMock = () =>
      blogPosts.find((p) => p.slug === slug || String(p.id) === String(slug)) ||
      null;
    if (!API_ORIGIN) return adapt(findMock());
    return adapt(
      await withFallback(
        () => api.get(`/blog/${encodeURIComponent(slug)}/`, { signal }),
        findMock,
      ),
    );
  },
};
