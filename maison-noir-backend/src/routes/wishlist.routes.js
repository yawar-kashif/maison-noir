import { Router } from "express";
import * as c from "../controllers/wishlist.controller.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();
router.get("/", requireAuth, asyncHandler(c.getWishlist));
router.post("/", requireAuth, asyncHandler(c.addWishlist));
router.delete("/:productId", requireAuth, asyncHandler(c.removeWishlist));
export default router;
