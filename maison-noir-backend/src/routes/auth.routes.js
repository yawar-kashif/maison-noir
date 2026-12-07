import { Router } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import * as c from "../controllers/auth.controller.js";
import { requireAuth } from "../middleware/auth.js";
import { authLimiter } from "../middleware/rateLimiters.js";
import { validate } from "../middleware/validate.js";
import { registerSchema, loginSchema } from "../validators/schemas.js";
import { z } from "zod";

const router = Router();
router.post("/register", authLimiter, validate(registerSchema), asyncHandler(c.register));
router.post("/login", authLimiter, validate(loginSchema), asyncHandler(c.login));
router.post("/refresh", authLimiter, asyncHandler(c.refresh));
router.post("/logout", asyncHandler(c.logout));
router.get("/me", requireAuth, asyncHandler(c.me));
router.post("/forgot-password", authLimiter, asyncHandler(c.forgotPassword));
router.post("/recovery-session", authLimiter, asyncHandler(c.createRecoverySession));
router.post("/reset-password", requireAuth, asyncHandler(c.updatePassword));
export default router;
