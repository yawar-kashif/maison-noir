import { Router } from "express";
import * as c from "../controllers/orders.controller.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { requireAuth, requireAdmin } from "../middleware/auth.js";

const router = Router();
router.post("/", requireAuth, asyncHandler(c.createOrder));
router.get("/my-orders", requireAuth, asyncHandler(c.myOrders));
router.get("/", requireAuth, requireAdmin, asyncHandler(c.adminOrders));
router.get("/:id", requireAuth, asyncHandler(c.getOrder));
router.patch("/:id/cancel", requireAuth, asyncHandler(c.cancelMyOrder));
router.patch("/:id/status", requireAuth, requireAdmin, asyncHandler(c.updateOrderStatus));
export default router;
