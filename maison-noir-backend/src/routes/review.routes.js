import { Router } from "express";
import * as c from "../controllers/reviews.controller.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();
router.get("/product/:productId", asyncHandler(c.listReviews));
router.post("/product/:productId", requireAuth, asyncHandler(c.createReview));
router.put("/:reviewId", requireAuth, asyncHandler(c.updateReview));
router.patch("/:reviewId", requireAuth, asyncHandler(c.updateReview));
router.delete("/:reviewId", requireAuth, asyncHandler(c.deleteReview));
export default router;
