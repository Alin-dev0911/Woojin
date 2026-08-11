import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";

import {
	getActivityLogs,
} from "../services/activityLogService.js";

export const getActivityLogList =
	asyncHandler(async (req, res) => {
		const {
			page = 1,
			limit = 20,
			search = "",
			module = "",
			action = "",
		} = req.query;

		const result =
			await getActivityLogs({
				page: Number(page),
				limit: Number(limit),
				search,
				module,
				action,
			});

		return res.status(200).json(
			new ApiResponse(
				true,
				"Activity logs retrieved successfully.",
				result,
			),
		);
	});