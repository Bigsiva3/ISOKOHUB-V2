const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const axios = require("axios");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// ======================================
// HOME
// ======================================

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "ISOKOHUB PayPack Server Running",
  });
});

// ======================================
// GET PAYPACK ACCESS TOKEN
// ======================================

app.get("/api/paypack/token", async (req, res) => {
  try {
    const response = await axios.post(
      "https://payments.paypack.rw/api/auth/agents/authorize",
      {
        client_id: process.env.PAYPACK_CLIENT_ID,
        client_secret: process.env.PAYPACK_CLIENT_SECRET,
      }
    );

    res.json(response.data);
  } catch (error) {
    console.log("========== TOKEN ERROR ==========");
    console.log(error.response?.data || error.message);

    res.status(500).json({
      success: false,
      error: error.response?.data || error.message,
    });
  }
});

// ======================================
// CASH IN
// ======================================

app.post("/api/paypack/cashin", async (req, res) => {
  console.log("BODY RECEIVED:", req.body);
  try {
    const { phone, amount } = req.body;
    console.log("PHONE:", phone);
console.log("AMOUNT:", amount);
    if (!phone || !amount) {
      return res.status(400).json({
        success: false,
        error: "Phone and amount are required",
      });
    }

    // STEP 1: Get Access Token
    const auth = await axios.post(
      "https://payments.paypack.rw/api/auth/agents/authorize",
      {
        client_id: process.env.PAYPACK_CLIENT_ID,
        client_secret: process.env.PAYPACK_CLIENT_SECRET,
      }
    );

    const token = auth.data.access;

    // STEP 2: Cash In
    const response = await axios.post(
      "https://payments.paypack.rw/api/transactions/cashin",
      {
        amount: Number(amount),
        number: phone,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    res.json(response.data);
  } catch (error) {
    console.log("========== CASHIN ERROR ==========");
    console.log(error.response?.data || error.message);

    res.status(500).json({
      success: false,
      error: error.response?.data || error.message,
    });
  }
});

// ======================================

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});