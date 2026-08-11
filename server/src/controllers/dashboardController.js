import ApiResponse from "../utils/ApiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";

import {
	getDashboardSummary as getDashboardSummaryService,
	getDashboardAnalytics as getDashboardAnalyticsService,

} from "../services/dashboardService.js";

export const getDashboardSummary =
	asyncHandler(async (req, res) => {
		const result =
			await getDashboardSummaryService();

		return res.status(200).json(
			new ApiResponse(
				true,
				"Dashboard summary retrieved successfully.",
				{
					statistics:
						result.statistics,

					latestProducts:
						result.latestProducts.map(
							(product) =>
								product.toSafeObject(),
						),
				},
			),
		);
	});
export const getDashboardAnalytics =
	asyncHandler(async (req, res) => {
		const analytics =
			await getDashboardAnalyticsService({
				year: req.query.year,
			});

		return res.status(200).json(
			new ApiResponse(
				true,
				"Dashboard analytics retrieved successfully.",
				{
					analytics,
				},
			),
		);
	});