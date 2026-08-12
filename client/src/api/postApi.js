import axios from "axios";

const api = axios.create({
	baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});

export const getPublicPosts = async (params = {}) => {
	const response = await api.get("/posts/public", {
		params,
	});

	return response.data;
};

export const getPublicPostDetail = async (slug) => {
	const response = await api.get(`/posts/public/${slug}`);

	return response.data;
};
