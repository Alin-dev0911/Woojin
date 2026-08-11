import axios from "axios";

import {
	clearAuthStorage,
	getAccessToken,
	setAccessToken,
} from "../utils/authStorage.js";

const axiosClient = axios.create({
	baseURL:
		import.meta.env.VITE_API_URL ||
		"http://localhost:5000/api",
	withCredentials: true,
	headers: {
		"Content-Type": "application/json",
	},
});

axiosClient.interceptors.request.use((config) => {
	const accessToken = getAccessToken();

	if (accessToken) {
		config.headers.Authorization =
			`Bearer ${accessToken}`;
	}

	return config;
});

let isRefreshing = false;
let refreshQueue = [];

const resolveRefreshQueue = (
	error,
	newAccessToken = null,
) => {
	refreshQueue.forEach(({ resolve, reject }) => {
		if (error) {
			reject(error);
		} else {
			resolve(newAccessToken);
		}
	});

	refreshQueue = [];
};

axiosClient.interceptors.response.use(
	(response) => response,
	async (error) => {
		const originalRequest = error.config;

		if (
			error.response?.status !== 401 ||
			originalRequest?._retry ||
			originalRequest?.url?.includes("/auth/login") ||
			originalRequest?.url?.includes(
				"/auth/refresh-token",
			)
		) {
			return Promise.reject(error);
		}

		if (isRefreshing) {
			return new Promise((resolve, reject) => {
				refreshQueue.push({
					resolve: (token) => {
						originalRequest.headers.Authorization =
							`Bearer ${token}`;

						resolve(
							axiosClient(originalRequest),
						);
					},
					reject,
				});
			});
		}

		originalRequest._retry = true;
		isRefreshing = true;

		try {
			const response = await axios.post(
				`${
					axiosClient.defaults.baseURL
				}/auth/refresh-token`,
				{},
				{
					withCredentials: true,
				},
			);

			const newAccessToken =
				response.data?.data?.accessToken;

			if (!newAccessToken) {
				throw new Error(
					"Access token was not returned.",
				);
			}

			setAccessToken(newAccessToken);

			resolveRefreshQueue(
				null,
				newAccessToken,
			);

			originalRequest.headers.Authorization =
				`Bearer ${newAccessToken}`;

			return axiosClient(originalRequest);
		} catch (refreshError) {
			resolveRefreshQueue(refreshError);

			clearAuthStorage();

			if (
				window.location.pathname !==
				"/login"
			) {
				window.location.href = "/login";
			}

			return Promise.reject(refreshError);
		} finally {
			isRefreshing = false;
		}
	},
);

export default axiosClient;