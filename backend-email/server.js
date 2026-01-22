import express from "express";
import nodemailer from "nodemailer";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.post("/send-email", async (req, res) => {
  const { customer, cart, totalPrice, totalTons, orderDate } = req.body;

  const orderList = cart.map(
    (item, i) =>
      `${i + 1}. ${item.name} - ${item.quantity} ton x Rp ${item.priceNum.toLocaleString("id-ID")}`
  ).join("<br>");

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: `"BioShell Energy" <${process.env.EMAIL_USER}>`,
      to: "ap7417836@gmail.com",
      subject: "Pesanan Baru - BioShell Energy",
      html: `
        <h2>Pesanan Baru</h2>
        <p><b>Tanggal:</b> ${orderDate}</p>

        <h3>Data Pelanggan</h3>
        <p>Nama: ${customer.name}</p>
        <p>Perusahaan: ${customer.company || "-"}</p>
        <p>Email: ${customer.email}</p>
        <p>Telepon: ${customer.phone}</p>
        <p>Alamat: ${customer.address}</p>

        <h3>Detail Pesanan</h3>
        ${orderList}

        <h3>Total</h3>
        <p>Total Tonase: ${totalTons} ton</p>
        <p><b>Total Harga: Rp ${totalPrice.toLocaleString("id-ID")}</b></p>

        <h3>Catatan</h3>
        <p>${customer.notes || "-"}</p>
      `,
    });

    res.json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false });
  }
});

app.listen(3001, () => {
  console.log("✅ Backend email jalan di http://localhost:3001");
});
