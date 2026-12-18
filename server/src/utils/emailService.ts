import nodemailer, { Transporter } from 'nodemailer';
import { ENV } from '../config/env';

export interface ContactEmailPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

let transporter: Transporter | null = null;

const getTransporter = (): Transporter | null => {
  if (!ENV.EMAIL_USER || !ENV.EMAIL_PASS) {
    return null;
  }

  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: ENV.EMAIL_HOST,
      port: ENV.EMAIL_PORT,
      secure: ENV.EMAIL_SECURE,
      auth: {
        user: ENV.EMAIL_USER,
        pass: ENV.EMAIL_PASS,
      },
    });
  }

  return transporter;
};

export const sendContactNotification = async (
  payload: ContactEmailPayload
): Promise<{ sent: boolean; message?: string }> => {
  const mailer = getTransporter();

  if (!mailer) {
    console.info(
      '[EmailService] Email notification skipped: EMAIL_USER and EMAIL_PASS are not configured in .env'
    );
    return {
      sent: false,
      message: 'SMTP credentials not configured. Message stored in database.',
    };
  }

  try {
    const htmlContent = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0b0f19; color: #f8fafc; border-radius: 12px; border: 1px solid rgba(255,255,255,0.1); overflow: hidden;">
        <div style="background: linear-gradient(135deg, #6366f1 0%, #4338ca 100%); padding: 24px; text-align: center;">
          <h1 style="margin: 0; font-size: 22px; color: #ffffff; font-weight: 700; letter-spacing: -0.5px;">New Portfolio Contact Message</h1>
          <p style="margin: 6px 0 0; color: rgba(255,255,255,0.85); font-size: 14px;">Someone submitted a message on your personal website</p>
        </div>

        <div style="padding: 24px;">
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,0.08); color: #94a3b8; font-size: 13px; font-weight: 600; width: 110px;">FROM</td>
              <td style="padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,0.08); color: #ffffff; font-size: 14px; font-weight: 600;">${payload.name}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,0.08); color: #94a3b8; font-size: 13px; font-weight: 600;">EMAIL</td>
              <td style="padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,0.08); color: #6366f1; font-size: 14px;">
                <a href="mailto:${payload.email}" style="color: #6366f1; text-decoration: none;">${payload.email}</a>
              </td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,0.08); color: #94a3b8; font-size: 13px; font-weight: 600;">SUBJECT</td>
              <td style="padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,0.08); color: #ffffff; font-size: 14px;">${payload.subject}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,0.08); color: #94a3b8; font-size: 13px; font-weight: 600;">DATE</td>
              <td style="padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,0.08); color: #cbd5e1; font-size: 13px;">${new Date().toLocaleString()}</td>
            </tr>
          </table>

          <div style="background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: 8px; padding: 16px; margin-top: 10px;">
            <div style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.5px; color: #94a3b8; margin-bottom: 8px; font-weight: 600;">Message Content</div>
            <div style="color: #e2e8f0; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${payload.message}</div>
          </div>

          <div style="margin-top: 24px; text-align: center;">
            <a href="mailto:${payload.email}?subject=Re:%20${encodeURIComponent(payload.subject)}" 
               style="display: inline-block; background: #6366f1; color: #ffffff; font-weight: 600; font-size: 13px; padding: 12px 24px; border-radius: 8px; text-decoration: none;">
              Reply directly to ${payload.name}
            </a>
          </div>
        </div>

        <div style="border-top: 1px solid rgba(255,255,255,0.08); padding: 14px; text-align: center; color: #64748b; font-size: 12px;">
          Sent from your Developer Portfolio • Divya Sri V
        </div>
      </div>
    `;

    const info = await mailer.sendMail({
      from: `"Divya Sri Portfolio" <${ENV.EMAIL_USER}>`,
      to: ENV.EMAIL_RECEIVER,
      replyTo: `"${payload.name}" <${payload.email}>`,
      subject: `[Portfolio Contact] ${payload.subject} (from ${payload.name})`,
      text: `New contact submission from: ${payload.name} (${payload.email})\nSubject: ${payload.subject}\n\nMessage:\n${payload.message}`,
      html: htmlContent,
    });

    console.log(`[EmailService] Notification email sent successfully. ID: ${info.messageId}`);
    return { sent: true };
  } catch (error) {
    console.error('[EmailService] Failed to send email notification:', (error as Error).message);
    return { sent: false, message: (error as Error).message };
  }
};
