import express from "express";

import {
	createCategory,
	getCategoryDetail,
	getCategoryList,
    updateCategory,
	deleteCategory,
} from "../controllers/categoryController.js";

import { authenticate } from "../middlewares/authMiddleware.js";
import validate from "../middlewares/validateMiddleware.js";
import { requirePermission } from "../middlewares/permissionMiddleware.js";

import {
	createCategorySchema,
    updateCategorySchema,

} from "../validators/categoryValidator.js";


const router = express.Router();

router.get(
	"/",
	authenticate,
	requirePermission("categories", "view"),
	getCategoryList,
);

router.get(
	"/:id",
	authenticate,
	requirePermission("categories", "view"),
	getCategoryDetail,
);

router.post(
	"/",
	authenticate,
	requirePermission("categories", "create"),
	validate(createCategorySchema),
	createCategory,
);
router.patch(
    "/:id",
    authenticate,
    requirePermission("categories", "update"),
    validate(updateCategorySchema),
    updateCategory,
);
router.delete(
	"/:id",
	authenticate,
	requirePermission("categories", "delete"),
	deleteCategory,
);

export default router;