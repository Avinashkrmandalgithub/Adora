import rateLimit from "express-rate-limit";

const createRateLimiter = (max, message) => {
  return rateLimit({
    windowMs: 15 * 60 * 1000,
    max,
    standardHeaders: true,
    legacyHeaders: false,

    message: {
      success: false,
      message,
    },
  });
};

export const registerLimiter = createRateLimiter(
  10,
  "Too many registration attempts. Please try again later.",
);

export const loginLimiter = createRateLimiter(
  10,
  "Too many login attempts. Please try again later.",
);

export const forgotPasswordLimiter = createRateLimiter(
  5,
  "Too many password reset requests. Please try again later.",
);

export const resendVerificationLimiter = createRateLimiter(
  3,
  "Too many verification email requests. Please try again later.",
);

export const resetPasswordLimiter = createRateLimiter(
  5,
  "Too many password reset attempts. Please try again later.",
);
