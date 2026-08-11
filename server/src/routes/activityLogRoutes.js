import express from "express";

import {
	getActivityLogList,
} from "../controllers/activityLogController.js";

import { authenticate } from "../middlewares/authMiddleware.js";
import { requirePermission } from "../middlewares/permissionMiddleware.js";

const router = express.Router();

router.get(
	"/",
	authenticate,
	requirePermission(
		"analytics",
		"view",
	),
	getActivityLogList,
);

export default router;