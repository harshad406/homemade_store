import jwt from "jsonwebtoken";
import { User } from "../models/User.js";

export const auth = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ msg: "No token" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findByPk(decoded.id);

    next();
  } catch {
    res.status(401).json({ msg: "Unauthorized" });
  }
};

export const admin = async (req, res, next) => {
  if (req.user?.email !== process.env.ADMIN_EMAIL)
    return res.status(403).json({ msg: "Admin only" });

  next();
};
