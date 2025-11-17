import { Order } from "../models/Order.js";

export const placeOrder = async (req, res) => {
  try {
    const { items, totalAmount } = req.body;

    const order = await Order.create({
      userId: req.user.id,
      items,
      totalAmount,
    });

    res.json(order);
  } catch (e) {
    res.status(500).json({ error: e });
  }
};

export const myOrders = async (req, res) => {
  const orders = await Order.findAll({ where: { userId: req.user.id } });
  res.json(orders);
};
