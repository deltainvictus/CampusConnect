import bcrypt from "bcrypt";
import { randomInt, randomBytes, createHash } from "node:crypto";
import jwt from "jsonwebtoken";

import {
  findUserByEmail,
  findUserByRegistrationNumber,
  findUserForLogin,
  createPendingUserWithOtp,
  findLatestActiveOtp,
  incrementOtpAttempts,
  verifyOtpAndActivate,
  createOtpForUser,
  createSession,
} from "../repositories/auth.repository.js";

import { sendVerificationEmail } from "./email.service.js";

const OTP_EXPIRY_MINUTES = Number(
  process.env.OTP_EXPIRES_IN_MINUTES || 10
);

const generateOtp = () => {
  return randomInt(100000, 1000000).toString();
};

const ACCESS_TOKEN_EXPIRES_IN =
  process.env.ACCESS_TOKEN_EXPIRES_IN || "15m";

const REFRESH_TOKEN_EXPIRES_IN_DAYS = Number(
  process.env.REFRESH_TOKEN_EXPIRES_IN_DAYS || 7
);

const generateRefreshToken = () => {
  return randomBytes(64).toString("hex");
};

const hashRefreshToken = (token) => {
  return createHash("sha256").update(token).digest("hex");
};

export const registerUser = async (data) => {
  const {
    fullName,
    email,
    registrationNumber,
    branch,
    academicYear,
    password,
  } = data;

  // Check for existing email.
  const existingEmail = await findUserByEmail(email);

  if (existingEmail) {
    throw new Error("An account with this email already exists");
  }

  // Check for existing registration number.
  const existingRegistrationNumber =
    await findUserByRegistrationNumber(registrationNumber);

  if (existingRegistrationNumber) {
    throw new Error("This registration number is already registered");
  }

  // Hash password.
  const passwordHash = await bcrypt.hash(password, 12);

  // Generate and hash OTP.
  const otp = generateOtp();
  const otpHash = await bcrypt.hash(otp, 10);

  const expiresAt = new Date(
    Date.now() + OTP_EXPIRY_MINUTES * 60 * 1000
  );

  let user;

  try {
    // Create pending user and OTP atomically.
    user = await createPendingUserWithOtp({
      fullName,
      email,
      passwordHash,
      registrationNumber,
      branch,
      academicYear,
      otpHash,
      expiresAt,
    });
  } catch (error) {
    // Handle duplicate-key race conditions.
    if (error.code === "23505") {
      throw new Error(
        "An account with this email or registration number already exists"
      );
    }

    throw error;
  }

  // Send verification email.
  try {
    await sendVerificationEmail({ email, otp });
  } catch (error) {
    console.error("Verification email delivery failed:", error.message);

    throw new Error(
      "Account created, but verification email could not be sent. Please request a new OTP."
    );
  }

  return {
    message: "Registration successful. Check your email for the verification code.",
    user,
  };
};


export const verifyUserEmail = async ({ email, otp }) => {
  const user = await findUserByEmail(email);

  if (!user) {
    throw new Error("Invalid email or verification code");
  }

  if (user.email_verified) {
    throw new Error("Email is already verified");
  }

  const activeOtp = await findLatestActiveOtp(user.id);

  if (!activeOtp) {
    throw new Error("Verification code has expired or is no longer valid");
  }

  const isValidOtp = await bcrypt.compare(otp, activeOtp.otp_hash);

  if (!isValidOtp) {
  const updatedOtp = await incrementOtpAttempts(activeOtp.id);

  if (!updatedOtp) {
    throw new Error("Verification code is no longer valid");
  }

  if (updatedOtp.attempts >= 5) {
    throw new Error(
      "Maximum verification attempts reached. Please request a new code."
    );
  }

  throw new Error("Invalid email or verification code");
}
  const verifiedUser = await verifyOtpAndActivate(
    user.id,
    activeOtp.id
  );

  if (!verifiedUser) {
    throw new Error("Verification failed. Please request a new code.");
  }

  return {
    message: "Email verified successfully. You can now log in.",
    user: verifiedUser,
  };
};


export const resendVerificationOtp = async ({ email }) => {
  const user = await findUserByEmail(email);

  // Use a generic response to avoid revealing account existence.
  if (!user || user.email_verified) {
    return {
      message: "If the account exists and needs verification, a new code will be sent when eligible.",
    };
  }

  const otp = generateOtp();
  const otpHash = await bcrypt.hash(otp, 10);

  const expiresAt = new Date(
    Date.now() + OTP_EXPIRY_MINUTES * 60 * 1000
  );

  const result = await createOtpForUser({
    userId: user.id,
    otpHash,
    expiresAt,
  });

  if (result.status === "cooldown") {
    throw new Error(
      `Please wait ${result.retryAfter} seconds before requesting another code.`
    );
  }

  if (result.status !== "created") {
    return {
      message: "If the account exists and needs verification, a new code will be sent when eligible.",
    };
  }

  try {
    await sendVerificationEmail({ email, otp });
  } catch (error) {
    console.error("Resend email delivery failed:", error.message);
    throw new Error("Unable to send verification email. Please try again later.");
  }

  return {
    message: "A new verification code has been sent to your email.",
  };
};

export const loginUser = async ({ email, password }) => {
  const user = await findUserForLogin(email);

  // Keep invalid-email and invalid-password responses identical.
  if (!user) {
    throw new Error("Invalid email or password");
  }

  if (!user.email_verified) {
    throw new Error("Please verify your email before logging in");
  }

  const passwordMatches = await bcrypt.compare(
    password,
    user.password_hash
  );

  if (!passwordMatches) {
    throw new Error("Invalid email or password");
  }

  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is not configured");
  }

  const accessToken = jwt.sign(
    {
      sub: user.id,
      role: user.role,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: ACCESS_TOKEN_EXPIRES_IN,
    }
  );

  const refreshToken = generateRefreshToken();
  const refreshTokenHash = hashRefreshToken(refreshToken);

  const refreshExpiresAt = new Date(
    Date.now() +
      REFRESH_TOKEN_EXPIRES_IN_DAYS * 24 * 60 * 60 * 1000
  );

  const session = await createSession({
    userId: user.id,
    refreshTokenHash,
    expiresAt: refreshExpiresAt,
  });

  return {
    accessToken,
    refreshToken,
    user: {
      id: user.id,
      fullName: user.full_name,
      email: user.email,
      role: user.role,
    },
    sessionId: session.id,
  };
};