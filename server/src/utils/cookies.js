export const getRefreshTokenCookieName = () => {
	return (
		process.env.REFRESH_TOKEN_COOKIE_NAME ||
		"woojin_refresh_token"
	);
};

export const getRefreshTokenCookieOptions = () => {
	const isProduction = process.env.NODE_ENV === "production";

	return {
		httpOnly: true,
		secure: isProduction,
		sameSite: isProduction ? "none" : "lax",
		path: "/api/auth",
		maxAge: 7 * 24 * 60 * 60 * 1000,
	};
};

export const setRefreshTokenCookie = (res, refreshToken) => {
	res.cookie(
		getRefreshTokenCookieName(),
		refreshToken,
		getRefreshTokenCookieOptions(),
	);
};

export const clearRefreshTokenCookie = (res) => {
	const options = getRefreshTokenCookieOptions();

	res.clearCookie(getRefreshTokenCookieName(), {
		httpOnly: options.httpOnly,
		secure: options.secure,
		sameSite: options.sameSite,
		path: options.path,
	});
};