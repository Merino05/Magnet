import { lazy } from "react";
import { Route, Routes } from "react-router-dom";
import Layout from "../components/layout/Layout";
import ProtectedRoute from "../components/common/ProtectedRoute";
const Home = lazy(() => import("../pages/Home")),
  Products = lazy(() => import("../pages/Products")),
  Cart = lazy(() => import("../pages/Cart")),
  Login = lazy(() => import("../pages/Login")),
  Profile = lazy(() => import("../pages/Profile")),
  NotFound = lazy(() => import("../pages/NotFound"));
export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="products" element={<Products />} />
        <Route path="cart" element={<Cart />} />
        <Route path="login" element={<Login />} />
        <Route element={<ProtectedRoute />}>
          <Route path="profile" element={<Profile />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
