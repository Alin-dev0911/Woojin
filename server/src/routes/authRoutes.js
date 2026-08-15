import express from "express";

import {
	changeUserPassword,
	forgotPassword,
	getCurrentUser,
	login,
	logout,
	refreshAccessToken,
	resetPassword,
	updateCurrentUserAvatar,
} from "../controllers/authController.js";

import { authenticate } from "../middlewares/authMiddleware.js";
import validate from "../middlewares/validateMiddleware.js";
import upload from "../middlewares/uploadMiddleware.js";

import {
	changePasswordSchema,
	forgotPasswordSchema,
	loginSchema,
	resetPasswordSchema,
} from "../validators/authValidator.js";

const router = express.Router();

router.post(
	"/login",
	validate(loginSchema),
	login,
);

router.post("/refresh-token", refreshAccessToken);
router.post("/logout", logout);

router.get(
	"/me",
	authenticate,
	getCurrentUser,
);
router.patch(
	"/me/avatar",
	authenticate,
	upload.single("avatar"),
	updateCurrentUserAvatar,
);
router.patch(
	"/change-password",
	authenticate,
	validate(changePasswordSchema),
	changeUserPassword,
);

router.post(
	"/forgot-password",
	validate(forgotPasswordSchema),
	forgotPassword,
);

router.post(
	"/reset-password",
	validate(resetPasswordSchema),
	resetPassword,
);

export default router;
