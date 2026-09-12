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

import Terms from "./pages/legals/Terms.jsx";
import Privacy from "./pages/legals/Privacy.jsx";
import Cookies from "./pages/legals/Cookies.jsx";
import Contact from "./pages/legals/Contact.jsx";
import Help from "./pages/legals/Help.jsx";
import Security from "./pages/legals/Security.jsx";

import NotFound from "./pages/not_found/NotFound.jsx";
import ReportAd from "./pages/reportAd/ReportAd.jsx";

const publicExactRoutes = [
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
  "/terms",
  "/privacy",
  "/cookies",
  "/contact",
  "/help",
  "/security",
];

function App() {
  const location = useLocation();

  const noNavbarRoutes = [
    "/login",
    "/register",
    "/forgot-password",
    "/reset-password",
    "/verify-email",
  ];

  const isKnownDynamicRoute =
    location.pathname.startsWith("/ads/") ||
    location.pathname.startsWith("/category/") ||
    location.pathname.startsWith("/edit-ad/") ||
    location.pathname.startsWith("/promote-ad/");
  location.pathname.startsWith("/report/");

  const isNotFoundPage =
    !publicExactRoutes.includes(location.pathname) && !isKnownDynamicRoute;

  const hideNavbar =
    noNavbarRoutes.includes(location.pathname) || isNotFoundPage;

  return (
    <>
      {!hideNavbar && <Navbar />}

      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Home />} />

        {/* Auth routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/verify-email" element={<VerifyEmail />} />

        {/* Listing routes */}
        <Route path="/ads" element={<Ads />} />
        <Route path="/ads/:id" element={<AdDetails />} />
        <Route path="/report/:id" element={<ReportAd />} />

        {/* Category routes */}
        <Route path="/category/:category" element={<Ads />} />
        <Route path="/category/:category/:city" element={<Ads />} />

        {/* Legal & support */}
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/cookies" element={<Cookies />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/help" element={<Help />} />
        <Route path="/security" element={<Security />} />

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
