import axiosClient from "./axiosClient.js";

export const getCategoriesApi = async (params = {}) => {
	const response = await axiosClient.get(
		"/categories",
		{
			params,
		},
	);

	return response.data;
};

export const getCategoryDetailApi = async (id) => {
	const response = await axiosClient.get(
		`/categories/${id}`,
	);

	return response.data;
};

export const createCategoryApi = async (payload) => {
	const response = await axiosClient.post(
		"/categories",
		payload,
	);

	return response.data;
};

export const updateCategoryApi = async (
	id,
	payload,
) => {
	const response = await axiosClient.patch(
		`/categories/${id}`,
		payload,
	);

	return response.data;
};

export const deleteCategoryApi = async (id) => {
	const response = await axiosClient.delete(
		`/categories/${id}`,
	);

	return response.data;
};