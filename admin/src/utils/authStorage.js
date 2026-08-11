const ACCESS_TOKEN_KEY =
	"woojin_admin_access_token";

const CURRENT_USER_KEY =
	"woojin_admin_current_user";

export const getAccessToken = () => {
	return localStorage.getItem(ACCESS_TOKEN_KEY);
};

export const setAccessToken = (token) => {
	localStorage.setItem(
		ACCESS_TOKEN_KEY,
		token,
	);
};

export const removeAccessToken = () => {
	localStorage.removeItem(ACCESS_TOKEN_KEY);
};

export const getStoredUser = () => {
	const user = localStorage.getItem(
		CURRENT_USER_KEY,
	);

	if (!user) {
		return null;
	}

	try {
		return JSON.parse(user);
	} catch {
		return null;
	}
};

export const setStoredUser = (user) => {
	localStorage.setItem(
		CURRENT_USER_KEY,
		JSON.stringify(user),
	);
};

export const clearAuthStorage = () => {
	localStorage.removeItem(ACCESS_TOKEN_KEY);
	localStorage.removeItem(CURRENT_USER_KEY);
};