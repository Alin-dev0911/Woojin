import express from "express";

import {
	getDashboardAnalytics,
	getDashboardSummary,
} from "../controllers/dashboardController.js";

import { authenticate } from "../middlewares/authMiddleware.js";
import { requirePermission } from "../middlewares/permissionMiddleware.js";

const router = express.Router();

router.get(
	"/summary",
	authenticate,
	requirePermission(
		"analytics",
		"view",
	),
	getDashboardSummary,
);
router.get(
	"/analytics",
	authenticate,
	requirePermission("analytics", "view"),
	getDashboardAnalytics,
);

export default router;