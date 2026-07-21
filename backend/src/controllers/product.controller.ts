import { NextFunction, Request, Response } from "express";
import { readProducts } from "../data/data";

export const getProducts = (req: Request, res: Response, next: NextFunction) => {
  try {
    res.status(200).send(readProducts());
  } catch (err) {
    next(err);
  }
};
