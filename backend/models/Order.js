import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";

export const Order = sequelize.define("Order", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  userId: DataTypes.INTEGER,
  items: DataTypes.JSON, // [{id, name, price, qty}]
  totalAmount: DataTypes.FLOAT,
  status: { type: DataTypes.STRING, defaultValue: "Pending" },
});
