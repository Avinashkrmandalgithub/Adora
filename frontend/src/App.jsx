import { Routes, Route } from "react-router-dom";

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

function App() {
  return (
    <>
      {/* Global Navbar */}
      <Navbar />

      <Routes>
        {/* =====================================================
            PUBLIC ROUTES
        ===================================================== */}

        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/forgot-password" element={<ForgotPassword />} />

        <Route path="/reset-password" element={<ResetPassword />} />

        <Route path="/verify-email" element={<VerifyEmail />} />

        {/* =====================================================
            LISTING ROUTES
        ===================================================== */}

        {/* All ads */}
        <Route path="/ads" element={<Ads />} />

        {/* Individual ad */}
        <Route path="/ads/:id" element={<AdDetails />} />

        {/* =====================================================
            SEO CATEGORY ROUTES
        ===================================================== */}

        {/* Example:
            /category/services
            /category/electronics
        */}
        <Route path="/category/:category" element={<Ads />} />

        {/* Example:
            /category/services/mumbai
            /category/jobs/delhi
        */}
        <Route path="/category/:category/:city" element={<Ads />} />

        {/* =====================================================
            PROTECTED ROUTES
        ===================================================== */}

        <Route element={<ProtectedRoute />}>
          <Route path="/create-ad" element={<CreateAd />} />

          <Route path="/my-ads" element={<MyAds />} />

          <Route path="/credits" element={<Credits />} />

          <Route path="/profile" element={<Profile />} />

          <Route path="/edit-ad/:id" element={<EditAd />} />

          <Route path="/promote-ad/:id" element={<PromoteAd />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
