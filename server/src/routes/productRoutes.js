import express from "express";

import {
    addProductImages,
    createProduct,
    getProductBySlug,
    getProducts,
    getProductDetail,
    getProductList,
    updateProduct,
    deleteProduct,
    removeProductImage,
    updateProductThumbnail,
} from "../controllers/productController.js";

import { authenticate } from "../middlewares/authMiddleware.js";
import { requirePermission } from "../middlewares/permissionMiddleware.js";
import validate from "../middlewares/validateMiddleware.js";
import upload from "../middlewares/uploadMiddleware.js";

import { createProductSchema, updateProductSchema, removeProductImageSchema } from "../validators/productValidator.js";

const router = express.Router();

// PUBLIC
router.get("/public", getProducts);

router.get("/public/:slug", getProductBySlug);

// ADMIN
router.get("/", authenticate, requirePermission("products", "view"), getProductList);

router.get("/:id", authenticate, requirePermission("products", "view"), getProductDetail);

router.post("/", authenticate, requirePermission("products", "create"), validate(createProductSchema), createProduct);

router.post(
	"/:id/images",
	authenticate,
	requirePermission("products", "update"),
	upload.array("images", 10),
	addProductImages,
);

router.patch(
	"/:id",
	authenticate,
	requirePermission("products", "update"),
	validate(updateProductSchema),
	updateProduct,
);

router.patch(
	"/:id/thumbnail",
	authenticate,
	requirePermission("products", "update"),
	upload.single("thumbnail"),
	updateProductThumbnail,
);

router.delete("/:id", authenticate, requirePermission("products", "delete"), deleteProduct);

router.delete(
	"/:id/images",
	authenticate,
	requirePermission("products", "update"),
	validate(removeProductImageSchema),
	removeProductImage,
);

export default router;
