import api from "./api";

export const registerUser = (data) => {
  return api.post("/auth/register", data);
};

export const loginUser = (data) => {
  return api.post("/auth/login", data);
};

export const verifyEmail = (token) => {
  return api.get(`/auth/verify-email?token=${encodeURIComponent(token)}`);
};

export const resendVerificationEmail = (email, turnstileToken = null) => {
  return api.post("/auth/resend-verification", {
    email,
    turnstileToken,
  });
};

export const forgotPassword = (data) => {
  return api.post("/auth/forgot-password", data);
};

export const resetPassword = (data) => {
  return api.post("/auth/reset-password", data);
};

export const getCurrentUser = () => {
  return api.get("/auth/me");
};
