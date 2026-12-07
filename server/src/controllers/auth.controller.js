
import {
  registerUser,
  verifyUserEmail,
  resendVerificationOtp,
  loginUser,
} from "../services/auth.service.js";

// Register a new user.
export const register = async (req, res, next) => {
  try {
    const result = await registerUser(req.body);

    return res.status(201).json({
      success: true,
      ...result,
    });
  } catch (error) {
    if (error.code === "23505") {
      return res.status(409).json({
        success: false,
        message: "An account with this email or registration number already exists.",
      });
    }

    if (error.message.includes("already exists") ||
        error.message.includes("already registered")) {
      return res.status(409).json({
        success: false,
        message: error.message,
      });
    }

    if (error.message.includes("could not be sent")) {
      return res.status(503).json({
        success: false,
        message: error.message,
      });
    }

    next(error);
  }
};

// Verify email using OTP.
export const verifyEmail = async (req, res, next) => {
  try {
    const result = await verifyUserEmail(req.body);

    return res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    if (
      error.message.includes("Invalid") ||
      error.message.includes("expired") ||
      error.message.includes("already verified") ||
      error.message.includes("Maximum") ||
      error.message.includes("no longer valid")
    ) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    next(error);
  }
};

// Resend email verification OTP.
export const resendOtp = async (req, res, next) => {
  try {
    const result = await resendVerificationOtp(req.body);

    return res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    if (error.message.includes("Please wait")) {
      return res.status(429).json({
        success: false,
        message: error.message,
      });
    }

    if (error.message.includes("Unable to send")) {
      return res.status(503).json({
        success: false,
        message: error.message,
      });
    }

    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const result = await loginUser(req.body);

    const {
      refreshToken,
      accessToken,
      user,
    } = result;

    const refreshDays = Number(
      process.env.REFRESH_TOKEN_EXPIRES_IN_DAYS || 7
    );

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/api/auth",
      maxAge: refreshDays * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      success: true,
      message: "Login successful",
      accessToken,
      user,
    });
  } catch (error) {
    if (error.message === "Invalid email or password") {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    if (error.message === "Please verify your email before logging in") {
      return res.status(403).json({
        success: false,
        message: error.message,
      });
    }

    next(error);
  }
};