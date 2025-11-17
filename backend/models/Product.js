import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";

export const Product = sequelize.define("Product", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: DataTypes.STRING,
  price: DataTypes.FLOAT,
  category: DataTypes.STRING,
  description: DataTypes.TEXT,
  image: DataTypes.STRING,
});
