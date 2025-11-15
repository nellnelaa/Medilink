const PDFDocument = require("pdfkit");
const fs = require("fs-extra");
const path = require("path");

async function generateOrderPDF(order) {
  // Nama file PDF
  const filePath = path.join(__dirname, `order-${order.id}.pdf`);

  const doc = new PDFDocument({ size: "A4", margin: 50 });
  const writeStream = fs.createWriteStream(filePath);
  doc.pipe(writeStream);

  // Header
  doc.fontSize(16).text("Toko Alat Kesehatan", { align: "center" });
  doc.fontSize(12).text("Laporan Belanja Anda", { align: "center" });
  doc.moveDown();

  // Info User & Pembayaran
  doc.fontSize(10).text(`User ID : ${order.user_id}`);
  doc.text(`Nama    : ${order.user_name}`);
  doc.text(`Alamat  : ${order.shipping_address}`);
  doc.text(`No HP   : ${order.phone || "-"}`);
  doc.moveDown();

  doc.text(
    `Tanggal       : ${new Date(order.order_date).toLocaleDateString()}`
  );
  doc.text(`ID Paypal     : ${order.paypal_id || "-"}`);
  doc.text(`Nama Bank     : ${order.bank_name || "-"}`);
  doc.text(`Cara Bayar    : ${order.payment_method}`);
  doc.moveDown();

  // Tabel Produk
  doc.text("No.  Nama Produk dengan ID      Jumlah   Harga", {
    underline: true,
  });
  order.orders_item.forEach((item, idx) => {
    doc.text(
      `${idx + 1}. ${item.products.name}-${item.product_id}   ${
        item.quantity
      }   Rp. ${parseInt(item.price).toLocaleString()}`
    );
  });

  doc.moveDown();
  doc.text(
    `Total belanja (termasuk pajak): Rp. ${parseInt(
      order.total_amount
    ).toLocaleString()}`
  );
  doc.moveDown(2);

  doc.text("TANDATANGAN TOKO", { align: "right" });

  doc.end();

  // Tunggu sampai file selesai ditulis
  return new Promise((resolve, reject) => {
    writeStream.on("finish", () => resolve(filePath));
    writeStream.on("error", reject);
  });
}

module.exports = generateOrderPDF;
