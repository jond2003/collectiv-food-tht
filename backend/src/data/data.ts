import path from "path";
import { Order } from "../models/order.model";
import fs from "fs";
import { Product } from "../models/product.model";

const ordersFilePath = path.join(__dirname, "orders.json");
const productsFilePath = path.join(__dirname, "products.json");

export const readOrders = (): Order[] => {
  const raw = fs.readFileSync(ordersFilePath, "utf-8");
  return JSON.parse(raw) as Order[];
}

export const writeOrders = (orders: Order[]) => {
  fs.writeFileSync(ordersFilePath, JSON.stringify(orders, null, 2));
}

export const readProducts = (): Product[] => {
  const raw = fs.readFileSync(productsFilePath, "utf-8");
  return JSON.parse(raw) as Product[];
}
