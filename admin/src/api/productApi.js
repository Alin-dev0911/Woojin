import axiosClient from "./axiosClient.js";

export const getProductsApi = async (params = {}) => {
	const response = await axiosClient.get("/products", {
		params,
	});

	return response.data;
};

export const getProductDetailApi = async (id) => {
	const response = await axiosClient.get(`/products/${id}`);

	return response.data;
};

export const createProductApi = async (payload) => {
	const response = await axiosClient.post("/products", payload);

	return response.data;
};

export const updateProductApi = async (id, payload) => {
	const response = await axiosClient.patch(`/products/${id}`, payload);

	return response.data;
};

export const deleteProductApi = async (id) => {
	const response = await axiosClient.delete(`/products/${id}`);

	return response.data;
};

export const uploadProductImagesApi = async (id, files, alt = "") => {
	const formData = new FormData();

	files.forEach((file) => {
		formData.append("images", file);
	});

	formData.append("alt", alt);

	const response = await axiosClient.post(`/products/${id}/images`, formData, {
		headers: {
			"Content-Type": "multipart/form-data",
		},
	});

	return response.data;
};

export const updateProductThumbnailApi = async (productId, file, alt = "") => {
	const formData = new FormData();

	formData.append("thumbnail", file);

	formData.append("alt", alt);

	const response = await axiosClient.patch(`/products/${productId}/thumbnail`, formData, {
		headers: {
			"Content-Type": "multipart/form-data",
		},
	});

	return response.data;
};

export const addProductImagesApi = async (productId, files, alt = "") => {
	const formData = new FormData();

	files.forEach((file) => {
		formData.append("images", file);
	});

	formData.append("alt", alt);

	const response = await axiosClient.post(`/products/${productId}/images`, formData);

	return response.data;
};

export const removeProductImageApi = async (productId, publicId) => {
	const response = await axiosClient.delete(`/products/${productId}/images`, {
		data: {
			publicId,
		},
	});

	return response.data;
};
