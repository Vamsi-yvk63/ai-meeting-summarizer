import nodemailer from "nodemailer";
import { EMAIL_USER, EMAIL_PASS } from "../env";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: EMAIL_USER,
    pass: EMAIL_PASS,
  },
});

export async function sendEmail(
  to: string[] | string,
  subject: string,
  text: string
) {
  try {
    // Normalize recipients to string
    const toAddresses = Array.isArray(to) ? to.join(",") : to;

    const info = await transporter.sendMail({
      from: EMAIL_USER,
      to: toAddresses,
      subject,
      text,
    });

    console.log("Email sent:", info.response);
  } catch (err: any) {
    console.error("Email failed:", err.message);
    throw new Error("Failed to send email");
  }
}
