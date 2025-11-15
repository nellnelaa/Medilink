const nodemailer = require("nodemailer");

async function sendOrderEmail(toEmail, subject, text, attachmentPath) {
  const transporter = nodemailer.createTransport({
    host: "smtp.example.com",
    port: 587,
    secure: false,
    auth: {
      user: "your_email@example.com",
      pass: "your_email_password",
    },
  });

  const info = await transporter.sendMail({
    from: '"Toko Alat Kesehatan" <your_email@example.com>',
    to: toEmail,
    subject,
    text,
    attachments: [
      {
        filename: attachmentPath.split("/").pop(),
        path: attachmentPath,
      },
    ],
  });

  return info;
}

module.exports = sendOrderEmail;
