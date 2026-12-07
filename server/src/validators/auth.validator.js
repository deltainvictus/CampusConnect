
import { z } from "zod";

const srmEmailSchema = z
  .string()
  .trim()
  .email("Enter a valid email address")
  .transform((email) => email.toLowerCase())
  .refine(
    (email) =>
      email.endsWith("@srmist.edu.in") ||
      (
        process.env.NODE_ENV === "development" &&
        email === process.env.DEV_TEST_EMAIL?.toLowerCase()
      ),
    "Only @srmist.edu.in email addresses are allowed"
  );

export const registerSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Name must contain at least 2 characters")
    .max(100, "Name cannot exceed 100 characters"),

  email: srmEmailSchema,

  registrationNumber: z
    .string()
    .trim()
    .min(5, "Invalid registration number")
    .max(50, "Registration number is too long"),

  branch: z
    .string()
    .trim()
    .min(2, "Branch is required")
    .max(100, "Branch cannot exceed 100 characters"),

  academicYear: z
    .number()
    .int("Academic year must be a whole number")
    .min(1, "Academic year must be between 1 and 6")
    .max(6, "Academic year must be between 1 and 6"),

  password: z
    .string()
    .min(8, "Password must contain at least 8 characters")
    .max(72, "Password cannot exceed 72 characters"),
});

export const verifyEmailSchema = z.object({
  email: srmEmailSchema,
  otp: z
    .string()
    .regex(/^\d{6}$/, "OTP must contain exactly 6 digits"),
});

export const resendOtpSchema = z.object({
  email: srmEmailSchema,
});

export const loginSchema = z.object({
  email: srmEmailSchema,
  password: z
    .string()
    .min(1, "Password is required")
    .max(72, "Invalid password"),
});
