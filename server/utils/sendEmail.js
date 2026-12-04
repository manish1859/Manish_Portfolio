import nodemailer from 'nodemailer';

export const sendContactNotification = async ({ name, email, subject, message }) => {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    console.log(`[Email Notification Note] SMTP credentials not provided in .env. Skipping real email dispatch. Message from "${name}" <${email}> recorded.`);
    return { sent: false, reason: 'SMTP not configured' };
  }

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const receiverEmail = process.env.CONTACT_RECEIVER_EMAIL || process.env.SMTP_USER;

    const mailOptions = {
      from: `"${name} (${email})" <${process.env.SMTP_FROM_EMAIL || user}>`,
      to: receiverEmail,
      replyTo: `"${name}" <${email}>`,
      subject: `[Portfolio Inquiry] ${subject} — from ${name} (${email})`,
      text: `New Contact Message Received\n\nName: ${name}\nSender Email: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px;">
          <h2 style="color: #2563EB; margin-top: 0;">New Contact Message Received</h2>
          <p>You have received a new contact inquiry through your portfolio website.</p>
          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 20px 0;" />
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 8px 0; color: #64748B; width: 100px;"><strong>Name:</strong></td>
              <td style="padding: 8px 0; color: #0F172A;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #64748B;"><strong>Email:</strong></td>
              <td style="padding: 8px 0; color: #0F172A;"><a href="mailto:${email}">${email}</a></td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #64748B;"><strong>Subject:</strong></td>
              <td style="padding: 8px 0; color: #0F172A;">${subject}</td>
            </tr>
          </table>
          <div style="margin-top: 20px; padding: 15px; background: #F8FAFC; border-radius: 6px; border-left: 4px solid #2563EB;">
            <p style="margin: 0; color: #0F172A; white-space: pre-wrap;">${message}</p>
          </div>
          <p style="margin-top: 25px; font-size: 12px; color: #94A3B8;">
            Sent from Manish Singh Kushwah Portfolio Website.
          </p>
        </div>
      `,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log(`Contact notification email sent: ${info.messageId}`);
    return { sent: true, messageId: info.messageId };
  } catch (error) {
    console.error('Error sending contact notification email:', error.message);
    return { sent: false, error: error.message };
  }
};
