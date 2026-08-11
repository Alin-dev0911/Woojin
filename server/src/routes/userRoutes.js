import express from "express";

import {
	createUser,
	getUserById,
	getUsers,
	lockUser,
	removeUser,
	resetUserPassword,
	unlockUser,
	updateUser,
} from "../controllers/userController.js";

import { authenticate } from "../middlewares/authMiddleware.js";
import { requireSuperAdmin } from "../middlewares/roleMiddleware.js";

const router = express.Router();

router.use(authenticate);
router.use(requireSuperAdmin);

router.get("/", getUsers);
router.post("/", createUser);

router.get("/:id", getUserById);
router.patch("/:id", updateUser);
router.delete("/:id", removeUser);

router.patch("/:id/lock", lockUser);
router.patch("/:id/unlock", unlockUser);
router.patch("/:id/reset-password", resetUserPassword);

export default router;