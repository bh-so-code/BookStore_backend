import express from "express";
import { placeOrder,getOrderHistory } from "../controller/order.controller.js";
import { protectRoute } from "../middleware/auth.middleware.js";
import { get } from "mongoose";
const router = express.Router();

router.post("/placeorder",protectRoute, placeOrder)
router.get("/history",protectRoute, getOrderHistory)
export default router;