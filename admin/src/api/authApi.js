import axiosClient from "./axiosClient.js";

export const loginApi = async (payload) => {
	const response = await axiosClient.post("/auth/login", payload);

	return response.data;
};

export const getMeApi = async () => {
	const response = await axiosClient.get("/auth/me");

	return response.data;
};

export const logoutApi = async () => {
	const response = await axiosClient.post("/auth/logout");

	return response.data;
};

export const changePasswordApi = async (payload) => {
	const response = await axiosClient.patch("/auth/change-password", payload);

	return response.data;
};

export const updateAvatarApi = async (file) => {
	const formData = new FormData();

	formData.append("avatar", file);

	const response = await axiosClient.patch("/auth/me/avatar", formData);

	return response.data;
};
