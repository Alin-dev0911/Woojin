import axiosClient from "./axiosClient";

export const getUsers = async (params = {}) => {
	const response = await axiosClient.get("/users", {
		params,
	});

	return response.data;
};

export const getUserDetail = async (id) => {
	const response = await axiosClient.get(`/users/${id}`);

	return response.data;
};

export const createUser = async (payload) => {
	const response = await axiosClient.post("/users", payload);

	return response.data;
};

export const updateUser = async (id, payload) => {
	const response = await axiosClient.patch(`/users/${id}`, payload);

	return response.data;
};

export const deleteUser = async (id) => {
	const response = await axiosClient.delete(`/users/${id}`);

	return response.data;
};

export const lockUser = async (id, payload = {}) => {
	const response = await axiosClient.patch(`/users/${id}/lock`, payload);

	return response.data;
};

export const unlockUser = async (id) => {
	const response = await axiosClient.patch(`/users/${id}/unlock`);

	return response.data;
};

export const resetUserPassword = async (id) => {
	const response = await axiosClient.patch(`/users/${id}/reset-password`);

	return response.data;
};
