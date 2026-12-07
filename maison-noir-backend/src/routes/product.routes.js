import { Router } from "express";
import * as c from "../controllers/products.controller.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { requireAuth, requireAdmin } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import { productSchema } from "../validators/schemas.js";

const router = Router();
router.get("/", asyncHandler(c.listProducts));
router.get("/:id", asyncHandler(c.getProduct));
router.post("/", requireAuth, requireAdmin, validate(productSchema), asyncHandler(c.createProduct));
router.put("/:id", requireAuth, requireAdmin, validate(productSchema), asyncHandler(c.updateProduct));
router.patch("/:id", requireAuth, requireAdmin, asyncHandler(c.patchProduct));
router.delete("/:id", requireAuth, requireAdmin, asyncHandler(c.deleteProduct));
export default router;
