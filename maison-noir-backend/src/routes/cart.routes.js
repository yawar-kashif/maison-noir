import { Router } from "express";
import * as c from "../controllers/cart.controller.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();
router.get("/", requireAuth, asyncHandler(c.getCart));
router.post("/", requireAuth, asyncHandler(c.addCartItem));
router.put("/:itemId", requireAuth, asyncHandler(c.updateCartItem));
router.patch("/:itemId", requireAuth, asyncHandler(c.updateCartItem));
router.delete("/:itemId", requireAuth, asyncHandler(c.removeCartItem));
export default router;
