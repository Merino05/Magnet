import api from "./apiClient";
import { withFallback } from "./withFallback";
import { adapt, toPage } from "../utils/adapters";
import site from "../data/siteConfig";
import banners from "../data/mockBanners";
import home from "../data/mockHome";
import aboutPage from "../data/aboutPage";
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
};
