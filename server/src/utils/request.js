export const getClientIp = (req) => {
	const forwardedFor = req.headers["x-forwarded-for"];

	if (typeof forwardedFor === "string") {
		return forwardedFor.split(",")[0].trim();
	}

	return req.socket.remoteAddress || "";
};

export const getUserAgent = (req) => {
	return req.headers["user-agent"] || "";
};