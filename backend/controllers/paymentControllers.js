import Razorpay from "razorpay";
import crypto from "crypto";

const razor = new Razorpay({
  key_id: process.env.RAZORPAY_KEY,
  key_secret: process.env.RAZORPAY_SECRET,
});

export const createPayment = async (req, res) => {
  const { amount } = req.body;

  const order = await razor.orders.create({
    amount: amount * 100,
    currency: "INR",
  });

  res.json(order);
};

export const verifyPayment = async (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } =
    req.body;

  const sign = crypto
    .createHmac("sha256", process.env.RAZORPAY_SECRET)
    .update(razorpay_order_id + "|" + razorpay_payment_id)
    .digest("hex");

  if (sign !== razorpay_signature)
    return res.status(400).json({ msg: "Payment verification failed" });

  res.json({ msg: "Payment verified" });
};
