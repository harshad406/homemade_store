import { Product } from "../models/Product.js";
import { Order } from "../models/Order.js";

export const addProduct = async (req, res) => {
  try {
    const { name, price, category, description, image } = req.body;

    const product = await Product.create({
      name,
      price,
      category,
      description,
      image,
    });

    res.json(product);
  } catch (e) {
    res.status(500).json({ error: e });
  }
};

export const deleteProduct = async (req, res) => {
  await Product.destroy({ where: { id: req.params.id } });
  res.json({ msg: "Deleted" });
};

export const getAdminProducts = async (req, res) => {
  const products = await Product.findAll();
  res.json(products);
};

export const getAdminOrders = async (req, res) => {
  const orders = await Order.findAll();
  res.json(orders);
};
