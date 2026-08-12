import express from "express";

import { getActivityLogList } from "../controllers/activityLogController.js";

import { authenticate } from "../middlewares/authMiddleware.js";

import { requireSuperAdmin } from "../middlewares/roleMiddleware.js";

const router = express.Router();

router.get("/", authenticate, requireSuperAdmin, getActivityLogList);

export default router;
