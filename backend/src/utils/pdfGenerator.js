const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");

const generateInvoicePDF = async (orderData, userData) => {
  return new Promise((resolve, reject) => {
    try {
      // Buat direktori invoices jika belum ada
      const invoiceDir = path.join(__dirname, "../invoices");
      if (!fs.existsSync(invoiceDir)) {
        fs.mkdirSync(invoiceDir, { recursive: true });
        console.log("✅ Invoices directory created");
      }

      const filename = `invoice-${orderData.order_number}.pdf`;
      const filepath = path.join(invoiceDir, filename);

      console.log(`📄 Generating PDF: ${filename}`);

      const doc = new PDFDocument({ margin: 50, size: "A4" });
      const stream = fs.createWriteStream(filepath);

      doc.pipe(stream);

      // Header
      doc
        .fontSize(20)
        .font("Helvetica-Bold")
        .text("Toko Alat Kesehatan", { align: "center" })
        .moveDown(0.5);

      doc
        .fontSize(14)
        .font("Helvetica")
        .text("Laporan Belanja Anda", { align: "center" })
        .moveDown(2);

      // Info User dan Order
      const leftColumn = 50;
      const rightColumn = 350;
      let yPosition = doc.y;

      doc.fontSize(10).font("Helvetica");

      // Kolom Kiri
      doc.text(`User ID : ${userData.id}`, leftColumn, yPosition);
      doc.text(
        `Nama    : ${userData.username || "-"}`,
        leftColumn,
        yPosition + 20
      );
      doc.text(
        `Alamat  : ${orderData.shipping_address}`,
        leftColumn,
        yPosition + 40,
        { width: 280 }
      );
      doc.text(
        `No HP   : ${userData.contact_no || "-"}`,
        leftColumn,
        yPosition + 60
      );

      // Kolom Kanan
      const orderDate = new Date(orderData.order_date);
      const formattedDate = orderDate.toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      });

      doc.text(`Tanggal         : ${formattedDate}`, rightColumn, yPosition);
      doc.text(
        `ID Paypal       : ${userData.paypal_id || "-"}`,
        rightColumn,
        yPosition + 20
      );
      doc.text(
        `Nama Bank       : ${orderData.payment_method}`,
        rightColumn,
        yPosition + 40
      );
      doc.text(
        `Cara Bayar      : (Prepaid/Postpaid)`,
        rightColumn,
        yPosition + 60
      );

      doc.moveDown(6);

      // Tabel Produk
      const tableTop = doc.y;

      // Header Tabel
      doc
        .fontSize(10)
        .font("Helvetica-Bold")
        .rect(50, tableTop, 495, 25)
        .stroke();

      doc.text("No.", 55, tableTop + 8);
      doc.text("Nama Produk dengan IDnya", 95, tableTop + 8);
      doc.text("Jumlah", 385, tableTop + 8);
      doc.text("Harga", 455, tableTop + 8);

      // Isi Tabel
      let currentY = tableTop + 25;
      doc.font("Helvetica");

      orderData.orders_item.forEach((item, index) => {
        const rowHeight = 30;

        doc.rect(50, currentY, 495, rowHeight).stroke();

        doc.text(`${index + 1}.`, 55, currentY + 10);
        doc.text(item.products.name, 95, currentY + 10, { width: 270 });
        doc.text(`${item.quantity}`, 395, currentY + 10);
        doc.text(
          `Rp. ${Number(item.price).toLocaleString("id-ID")}`,
          455,
          currentY + 10
        );

        currentY += rowHeight;
      });

      // Total
      doc.moveDown(2);
      doc
        .fontSize(11)
        .font("Helvetica-Bold")
        .text(
          `Total belanja (termasuk pajak): Rp. ${Number(
            orderData.total_amount
          ).toLocaleString("id-ID")}`,
          50
        );

      // Footer
      doc
        .fontSize(10)
        .font("Helvetica")
        .text("TANDATANGAN TOKO", 400, doc.page.height - 100, {
          align: "right",
        });

      doc.end();

      stream.on("finish", () => {
        console.log(`✅ PDF generated successfully: ${filepath}`);
        resolve(filepath);
      });

      stream.on("error", (err) => {
        console.error("❌ Error generating PDF:", err);
        reject(err);
      });
    } catch (error) {
      console.error("❌ Error in generateInvoicePDF:", error);
      reject(error);
    }
  });
};

module.exports = { generateInvoicePDF };
