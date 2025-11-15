const nodemailer = require("nodemailer");

const createTransporter = async () => {
  try {
    // Ethereal akan otomatis membuat akun test
    const testAccount = await nodemailer.createTestAccount();

    console.log("=================================");
    console.log("Ethereal Email Test Account Created:");
    console.log("User:", testAccount.user);
    console.log("Pass:", testAccount.pass);
    console.log("=================================");

    const transporter = nodemailer.createTransport({
      host: "smtp.ethereal.email",
      port: 587,
      secure: false, // true untuk port 465, false untuk port lain
      auth: {
        user: testAccount.user,
        pass: testAccount.pass,
      },
    });

    // Verify connection
    await transporter.verify();
    console.log("✅ Ethereal SMTP server is ready to take our messages");

    return transporter;
  } catch (error) {
    console.error("❌ Error creating transporter:", error);
    throw error;
  }
};

module.exports = { createTransporter };
