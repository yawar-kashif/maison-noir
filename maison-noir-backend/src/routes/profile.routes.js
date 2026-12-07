import { Router } from "express";
import * as c from "../controllers/profile.controller.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();
router.get("/", requireAuth, asyncHandler(c.getProfile));
router.patch("/", requireAuth, asyncHandler(c.updateProfile));
export default router;
