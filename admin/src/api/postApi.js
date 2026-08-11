import axiosClient from "./axiosClient.js";

export const getPostsApi = async (params = {}) => {
	const response = await axiosClient.get("/posts", {
		params,
	});

	return response.data;
};

export const getPostDetailApi = async (id) => {
	const response = await axiosClient.get(
		`/posts/${id}`,
	);

	return response.data;
};

export const createPostApi = async (payload) => {
	const response = await axiosClient.post(
		"/posts",
		payload,
	);

	return response.data;
};

export const updatePostApi = async (
	id,
	payload,
) => {
	const response = await axiosClient.patch(
		`/posts/${id}`,
		payload,
	);

	return response.data;
};

export const deletePostApi = async (id) => {
	const response = await axiosClient.delete(
		`/posts/${id}`,
	);

	return response.data;
};

export const updatePostThumbnailApi = async (
	id,
	file,
	alt = "",
) => {
	const formData = new FormData();

	formData.append("thumbnail", file);
	formData.append("alt", alt);

	const response = await axiosClient.patch(
		`/posts/${id}/thumbnail`,
		formData,
		{
			headers: {
				"Content-Type": "multipart/form-data",
			},
		},
	);

	return response.data;
};