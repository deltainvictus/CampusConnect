import { rateLimit } from "express-rate-limit";
import { Router } from "express";

import {
  register,
  verifyEmail,
  resendOtp,
  login,
} from "../controllers/auth.controller.js";

import { validate } from "../middleware/validate.middleware.js";

import {
  registerSchema,
  verifyEmailSchema,
  resendOtpSchema,
  loginSchema,
} from "../validators/auth.validator.js";

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests. Please try again later.",
  },
});

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many login attempts. Please try again later.",
  },
});

const router = Router();

// POST /api/auth/register
router.post("/register", authLimiter, validate(registerSchema), register);

// POST /api/auth/verify-email
router.post(
  "/verify-email",
  authLimiter,
  validate(verifyEmailSchema),
  verifyEmail
);

// POST /api/auth/resend-otp
router.post(
  "/resend-otp",
  authLimiter,
  validate(resendOtpSchema),
  resendOtp
);

// POST /api/auth/login
router.post("/login", loginLimiter, validate(loginSchema), login);

export default router;