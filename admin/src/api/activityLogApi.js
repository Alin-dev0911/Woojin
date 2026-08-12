import axiosClient from "./axiosClient";

export const getActivityLogs = async (params = {}) => {
	const response = await axiosClient.get("/activity-logs", {
		params,
	});

	return response.data;
};
