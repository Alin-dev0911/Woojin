import axios from "axios";

const api = axios.create({
	baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});

export const getPublicProducts = async (params = {}) => {
	const response = await api.get("/products/public", {
		params,
	});

	return response.data;
};
export const getPublicProductDetail = async (slug) => {
	const response = await api.get(`/products/public/${slug}`);

	return response.data;
};
