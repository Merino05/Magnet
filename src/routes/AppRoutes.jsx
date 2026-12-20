import { lazy } from "react";
import { Route, Routes } from "react-router-dom";
import Layout from "../components/layout/Layout";
import ProtectedRoute from "../components/common/ProtectedRoute";
import About from "../pages/About";
const Home = lazy(() => import("../pages/Home")),
  Products = lazy(() => import("../pages/Products")),
  Cart = lazy(() => import("../pages/Cart")),
  Login = lazy(() => import("../pages/Login")),
  Profile = lazy(() => import("../pages/Profile")),
  NotFound = lazy(() => import("../pages/NotFound")),
  Categories = lazy(() => import("../pages/Categories")),
  Discounts = lazy(() => import("../pages/Discounts")),
  ProductDetail = lazy(() => import("../pages/ProductDetail")),
  Blog = lazy(() => import("../pages/Blog")),
  BlogDetail = lazy(() => import("../pages/BlogDetail"));
export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="products" element={<Products />} />
        <Route path="products/:slug" element={<ProductDetail />} />
        <Route path="discounts" element={<Discounts />} />
        <Route path="categories" element={<Categories />} />
        <Route path="cart" element={<Cart />} />
        <Route path="login" element={<Login />} />
        <Route path="about" element={<About />} />
        <Route element={<ProtectedRoute />}>
          <Route path="profile" element={<Profile />} />
        </Route>
        <Route path="blog" element={<Blog />} />
<Route path="blog/:slug" element={<BlogDetail />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
