import { sendEmail } from "./services/email";

async function test() {
  try {
    await sendEmail(
      ["recipient@example.com"], // replace with your email
      "Test Meeting Summary",
      "This is a test email to verify the setup."
    );
    console.log("Test email sent successfully");
  } catch (err: any) {
    console.error("Test email failed:", err.message);
  }
}

test();
