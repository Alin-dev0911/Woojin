import axiosClient from "./axiosClient.js";

export const getDashboardSummaryApi = async () => {
	const response = await axiosClient.get(
		"/dashboard/summary",
	);

	return response.data;
};

export const getDashboardAnalyticsApi = async (
	year,
) => {
	const response = await axiosClient.get(
		"/dashboard/analytics",
		{
			params: {
				year,
			},
		},
	);

	return response.data;
};

export const getRecentActivityApi = async () => {
	const response = await axiosClient.get(
		"/activity-logs",
		{
			params: {
				page: 1,
				limit: 6,
			},
		},
	);

	return response.data;
};