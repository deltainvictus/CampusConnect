
import { Resend } from "resend";

export const sendVerificationEmail = async ({ email, otp }) => {
  const apiKey = process.env.RESEND_API_KEY;
  const emailFrom = process.env.EMAIL_FROM;

  if (!apiKey) {
    throw new Error("RESEND_API_KEY is not configured");
  }

  if (!emailFrom) {
    throw new Error("EMAIL_FROM is not configured");
  }

  // Initialize Resend only when sending an email.
  const resend = new Resend(apiKey);

  const { data, error } = await resend.emails.send({
    from: emailFrom,
    to: [email],
    subject: "Verify your CampusConnect account",
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 480px; margin: auto;">
        <h2>Welcome to CampusConnect!</h2>
        <p>Use the verification code below to verify your email address.</p>
        <h1 style="letter-spacing: 8px;">${otp}</h1>
        <p>This code expires in 10 minutes.</p>
        <p>If you didn't request this code, ignore this email.</p>
      </div>
    `,
    text: `Your CampusConnect verification code is ${otp}. It expires in 10 minutes.`,
  });

  if (error) {
    console.error("Resend email error:", error);
    throw new Error("Unable to send verification email");
  }

  return data;
};
