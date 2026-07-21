import { Router } from "express";
import { createOrder, getOrders } from "../controllers/order.controller";

const router = Router();

// GET
router.get('/', getOrders);

// POST
router.post('/', createOrder);

export default router;
