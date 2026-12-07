import { Router } from "express";
import * as c from "../controllers/categories.controller.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { requireAuth, requireAdmin } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import { categorySchema } from "../validators/schemas.js";

const router = Router();
router.get("/", asyncHandler(c.listCategories));
router.post("/", requireAuth, requireAdmin, validate(categorySchema), asyncHandler(c.createCategory));
router.put("/:id", requireAuth, requireAdmin, asyncHandler(c.updateCategory));
router.patch("/:id", requireAuth, requireAdmin, asyncHandler(c.updateCategory));
router.delete("/:id", requireAuth, requireAdmin, asyncHandler(c.deleteCategory));
export default router;
