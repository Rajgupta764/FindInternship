const express = require("express");
const Razorpay = require("razorpay");
const crypto = require("crypto");
const User = require("../models/User");
const { authMiddleware } = require("../middleware/auth");
const router = express.Router();

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

router.post("/create-order", authMiddleware, async (req, res) => {
  try {
    if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
      return res
        .status(500)
        .json({ error: "Razorpay credentials not configured" });
    }

    const options = {
      amount: 2000, // Rs. 20 = 2000 paise
      currency: "INR",
      receipt: `receipt_${req.userId}_${Date.now()}`,
    };

    const order = await razorpay.orders.create(options);
    res.json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post("/verify", authMiddleware, async (req, res) => {
  try {
    const { order_id, payment_id, signature } = req.body;

    if (!order_id || !payment_id || !signature) {
      return res
        .status(400)
        .json({
          error: "Missing required fields: order_id, payment_id, signature",
        });
    }

    const body = order_id + "|" + payment_id;
    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body.toString())
      .digest("hex");

    if (expectedSignature === signature) {
      // Update user subscription
      const expiryDate = new Date();
      expiryDate.setDate(expiryDate.getDate() + 30); // 1 month subscription

      await User.findByIdAndUpdate(req.userId, {
        "subscription.isActive": true,
        "subscription.expiresAt": expiryDate,
        "subscription.paymentId": payment_id,
      });

      res.json({ success: true, message: "Payment verified successfully" });
    } else {
      res.status(400).json({ success: false, message: "Invalid signature" });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
