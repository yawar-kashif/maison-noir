import { Router } from "express";
import * as c from "../controllers/admin.controller.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { requireAuth, requireAdmin } from "../middleware/auth.js";

const router = Router();
router.use(requireAuth, requireAdmin);
router.get("/dashboard", asyncHandler(c.dashboard));
router.get("/customers", asyncHandler(c.listCustomers));
export default router;
