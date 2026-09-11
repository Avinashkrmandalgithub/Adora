import { Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import ForgotPassword from "./pages/ForgotPassword.jsx";
import ResetPassword from "./pages/ResetPassword.jsx";
import VerifyEmail from "./pages/VerifyEmail.jsx";

import Ads from "./pages/Ads.jsx";
import AdDetails from "./pages/AdDetails.jsx";
import CreateAd from "./pages/CreateAd.jsx";
import MyAds from "./pages/MyAds.jsx";
import Credits from "./pages/Credits.jsx";
import Profile from "./pages/Profile.jsx";
import EditAd from "./pages/EditAd.jsx";
import PromoteAd from "./pages/PromoteAd.jsx";

import NotFound from "./pages/not_found/NotFound.jsx";

function App() {
  const location = useLocation();

  const noNavbarRoutes = [
    "/login",
    "/register",
    "/forgot-password",
    "/reset-password",
    "/verify-email",
  ];

  const isNotFoundPage =
    ![
      "/",
      "/login",
      "/register",
      "/forgot-password",
      "/reset-password",
      "/verify-email",
      "/ads",
      "/create-ad",
      "/my-ads",
      "/credits",
      "/profile",
    ].includes(location.pathname) &&
    !location.pathname.startsWith("/ads/") &&
    !location.pathname.startsWith("/category/") &&
    !location.pathname.startsWith("/edit-ad/") &&
    !location.pathname.startsWith("/promote-ad/");

  const hideNavbar =
    noNavbarRoutes.includes(location.pathname) || isNotFoundPage;

  return (
    <>
      {!hideNavbar && <Navbar />}

      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Home />} />

        {/* Auth routes - NO NAVBAR */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/verify-email" element={<VerifyEmail />} />

        {/* Listing routes */}
        <Route path="/ads" element={<Ads />} />
        <Route path="/ads/:id" element={<AdDetails />} />

        {/* Category routes */}
        <Route path="/category/:category" element={<Ads />} />
        <Route path="/category/:category/:city" element={<Ads />} />

        {/* Protected routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/create-ad" element={<CreateAd />} />

          <Route path="/my-ads" element={<MyAds />} />

          <Route path="/credits" element={<Credits />} />

          <Route path="/profile" element={<Profile />} />

          <Route path="/edit-ad/:id" element={<EditAd />} />

          <Route path="/promote-ad/:id" element={<PromoteAd />} />
        </Route>

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
