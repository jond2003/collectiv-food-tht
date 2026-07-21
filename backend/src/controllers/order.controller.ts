import { NextFunction, Request, Response } from "express";
import { validateOrder } from "../validators/order.validator";
import { Order } from "../models/order.model";
import { readOrders, writeOrders } from "../data/data";

export const createOrder = (req: Request, res: Response, next: NextFunction) => {
  try {
    const {
      customerName,
      deliveryAddress,
      deliveryDate,
      items,
      total
    } = req.body;

    const orders = readOrders();
    
    const nextId = orders.length > 0 ? orders[orders.length - 1]!.id + 1 : 1000

    const order: Order = {
      id: nextId,
      customerName,
      deliveryAddress,
      deliveryDate,
      items,
      total
    }
    const validationCheck = validateOrder(order);

    if (validationCheck.valid) {
      orders.push(order);
      writeOrders(orders);
      res.status(201).send(order);
    }
    else {
      res.status(400).send(validationCheck);
    }
  } catch (err) {
    next(err);
  }
};

export const getOrders = (req: Request, res: Response, next: NextFunction) => {
  try {
    res.status(200).send(readOrders());
  } catch (err) {
    next(err);
  }
};
