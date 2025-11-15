const { createTransporter } = require("../config/email");
const { generateInvoicePDF } = require("../utils/pdfGenerator");
const fs = require("fs");
const nodemailer = require("nodemailer");

const sendOrderInvoiceEmail = async (orderData, userData) => {
  try {
    console.log("📧 Starting email sending process...");

    // Generate PDF
    const pdfPath = await generateInvoicePDF(orderData, userData);

    // Buat transporter
    const transporter = await createTransporter();

    // Kirim email
    const mailOptions = {
      from: '"Toko Alat Kesehatan" <noreply@tokoalatkes.com>',
      to: userData.email,
      subject: `Invoice Order - ${orderData.order_number}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2c3e50;">Terima kasih atas pesanan Anda!</h2>
          <p>Halo <strong>${userData.username}</strong>,</p>
          <p>Pesanan Anda telah berhasil dibuat dengan detail sebagai berikut:</p>
          
          <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
            <tr>
              <td style="padding: 8px; border: 1px solid #ddd; background-color: #f8f9fa;"><strong>No. Order</strong></td>
              <td style="padding: 8px; border: 1px solid #ddd;">${
                orderData.order_number
              }</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: 1px solid #ddd; background-color: #f8f9fa;"><strong>Tanggal</strong></td>
              <td style="padding: 8px; border: 1px solid #ddd;">${new Date(
                orderData.order_date
              ).toLocaleDateString("id-ID")}</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: 1px solid #ddd; background-color: #f8f9fa;"><strong>Total</strong></td>
              <td style="padding: 8px; border: 1px solid #ddd;"><strong>Rp. ${Number(
                orderData.total_amount
              ).toLocaleString("id-ID")}</strong></td>
            </tr>
            <tr>
              <td style="padding: 8px; border: 1px solid #ddd; background-color: #f8f9fa;"><strong>Status</strong></td>
              <td style="padding: 8px; border: 1px solid #ddd;"><span style="color: #f39c12;">${
                orderData.status
              }</span></td>
            </tr>
          </table>

          <h3 style="color: #2c3e50;">Produk yang dipesan:</h3>
          <ul style="list-style: none; padding: 0;">
            ${orderData.orders_item
              .map(
                (item) =>
                  `<li style="padding: 8px; border-bottom: 1px solid #eee;">
                    📦 ${item.products.name} - <strong>${
                    item.quantity
                  }</strong> x Rp. ${Number(item.price).toLocaleString("id-ID")}
                  </li>`
              )
              .join("")}
          </ul>

          <p style="margin-top: 20px;">📎 Invoice lengkap terlampir dalam email ini.</p>
          <p>Terima kasih telah berbelanja di <strong>Toko Alat Kesehatan</strong>.</p>
          
          <hr style="margin: 30px 0; border: none; border-top: 1px solid #ddd;">
          <p style="font-size: 12px; color: #666; text-align: center;">
            Email ini dikirim otomatis, mohon tidak membalas email ini.<br>
            Jika ada pertanyaan, silakan hubungi customer service kami.
          </p>
        </div>
      `,
      attachments: [
        {
          filename: `invoice-${orderData.order_number}.pdf`,
          path: pdfPath,
        },
      ],
    };

    console.log(`📤 Sending email to: ${userData.email}`);
    const info = await transporter.sendMail(mailOptions);

    // Dapatkan preview URL untuk Ethereal
    const previewUrl = nodemailer.getTestMessageUrl(info);

    console.log("✅ Email sent successfully!");
    console.log("📬 Message ID:", info.messageId);
    console.log("🔗 Preview URL:", previewUrl);
    console.log("=================================");
    console.log("BUKA LINK INI UNTUK MELIHAT EMAIL:");
    console.log(previewUrl);
    console.log("=================================");

    // Hapus file PDF setelah dikirim (optional)
    try {
      fs.unlinkSync(pdfPath);
      console.log("🗑️  PDF file deleted after sending");
    } catch (err) {
      console.log("⚠️  Could not delete PDF file:", err.message);
    }

    return {
      success: true,
      messageId: info.messageId,
      previewUrl: previewUrl,
    };
  } catch (error) {
    console.error("❌ Error sending email:", error);
    throw error;
  }
};

module.exports = { sendOrderInvoiceEmail };
