import { sendEmail } from "./email-delivery";
import { escapeHtml } from "./campaigns/shared";

const domain = process.env.NEXTAUTH_URL || "https://dattasable.com";

const transporter = { sendMail: sendEmail };

export const sendVerificationEmail = async (email: string, token: string) => {
  const confirmLink = `${domain}/api/auth/verify?token=${encodeURIComponent(token)}&email=${encodeURIComponent(email)}`;

  await transporter.sendMail({
    from: `"Datta Sable Admin" <${process.env.EMAIL_FROM || "no-reply@dattasable.com"}>`,
    to: email,
    subject: "Verify your email - Datta Sable Admin",
    html: `
      <div style="font-family: var(--font-syne), sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #ffffff; color: #fff; border-radius: 10px;">
        <h2 style="color: #2862B0; text-align: center;">Verify Your Account</h2>
        <p>Hello,</p>
        <p>Thank you for signing up for the Datta Sable Admin Dashboard. To complete your registration and secure your account, please click the button below:</p>
        <div style="text-align: center; margin: 30px 0;">
          <a href="${confirmLink}" style="background-color: #2862B0; color: #ffffff; padding: 12px 24px; text-decoration: none; border-radius: 5px; font-weight: bold; display: inline-block;">Verify Email & Login</a>
        </div>
        <p>Or copy and paste this link into your browser:</p>
        <p style="word-break: break-all; color: #888;">${confirmLink}</p>
        <p>This link will expire in 1 hour.</p>
        <hr style="border: 0; border-top: 1px solid #333; margin: 20px 0;">
        <p style="font-size: 12px; color: #666; text-align: center;">If you didn't create an account, you can safely ignore this email.</p>
      </div>
    `,
  });
};

export const sendWelcomeEmail = async (email: string, name: string) => {
  await transporter.sendMail({
    from: `"Datta Sable" <${process.env.EMAIL_FROM || "contact@dattasable.com"}>`,
    to: email,
    subject: "Welcome to dattasable.com! 🚀",
    html: `
      <div style="font-family: var(--font-syne), sans-serif; max-width: 600px; margin: 0 auto; padding: 25px; background-color: #ffffff; color: #fff; border-radius: 10px; border: 1px solid #1a1a1a;">
        <h2 style="color: #2862B0; text-align: center; margin-bottom: 20px;">Welcome aboard, ${escapeHtml(name)}!</h2>
        <p>Hello ${name},</p>
        <p>Thanks for registering on the <strong>dattasable.com</strong> data platform. Your account is active, and you can now explore the latest technical guides and resources.</p>
        
        <h3 style="color: #2862B0; margin-top: 30px; margin-bottom: 15px;">🔥 Premium Guides & Resources to Get Started:</h3>
        <ul style="padding-left: 20px; line-height: 1.8;">
          <li>
            <a href="https://dattasable.com/blog/microsoft-fabric-architecture-explained-2026" style="color: #2862B0; text-decoration: underline;">
              <strong>Microsoft Fabric Architecture Explained</strong>
            </a> - The complete 2026 engineering blueprint.
          </li>
          <li>
            <a href="https://dattasable.com/blog/power-bi-direct-lake-performance-tuning-fabric" style="color: #2862B0; text-decoration: underline;">
              <strong>Power BI Direct Lake Tuning Guide</strong>
            </a> - DAX query optimization and performance tuning.
          </li>
          <li>
            <a href="https://dattasable.com/blog/microsoft-fabric-medallion-architecture-guide" style="color: #2862B0; text-decoration: underline;">
              <strong>Medallion Architecture Ingestion Guide</strong>
            </a> - Refining Bronze, Silver, and Gold data tiers.
          </li>
        </ul>

        <div style="text-align: center; margin: 35px 0;">
          <a href="https://dattasable.com/blog" style="background-color: #2862B0; color: #ffffff; padding: 12px 24px; text-decoration: none; border-radius: 5px; font-weight: bold; display: inline-block;">Explore the Hub</a>
        </div>

        <hr style="border: 0; border-top: 1px solid #222; margin: 30px 0;">
        <p style="font-size: 11px; color: #666; text-align: center;">
          You received this email because you registered on dattasable.com. Unsubscribe at any time.
        </p>
      </div>
    `,
  });
};

export { generateBlogCampaignHtml } from "./campaigns/shared";
