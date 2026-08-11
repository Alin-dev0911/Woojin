import express from "express";

import {
	deleteUploadedImage,
	uploadMultipleImages,
	uploadSingleImage,
} from "../controllers/uploadController.js";

import { authenticate } from "../middlewares/authMiddleware.js";
import upload from "../middlewares/uploadMiddleware.js";

const router = express.Router();

router.post(
	"/single",
	authenticate,
	upload.single("image"),
	uploadSingleImage,
);

router.post(
	"/multiple",
	authenticate,
	upload.array("images", 10),
	uploadMultipleImages,
);

router.delete(
	"/",
	authenticate,
	deleteUploadedImage,
);

export default router;