import jwt from "jsonwebtoken";

import User from "../models/User.js";

export const authenticate = async (req, res, next) => {
	try {
		const authorizationHeader = req.headers.authorization;

		if (
			!authorizationHeader ||
			!authorizationHeader.startsWith("Bearer ")
		) {
			return res.status(401).json({
				success: false,
				message: "Authentication token is required.",
			});
		}

		const accessToken =
			authorizationHeader.split(" ")[1];

		const decodedToken = jwt.verify(
			accessToken,
			process.env.JWT_ACCESS_SECRET,
		);

		const user = await User.findOne({
			_id: decodedToken.userId,
			isDeleted: false,
		});

		if (!user) {
			return res.status(401).json({
				success: false,
				message:
					"The account associated with this token no longer exists.",
			});
		}

		if (!user.isActive || user.isLocked) {
			return res.status(403).json({
				success: false,
				message: "This account cannot access the system.",
			});
		}

		if (
			user.passwordChangedAt &&
			decodedToken.iat * 1000 <
				user.passwordChangedAt.getTime()
		) {
			return res.status(401).json({
				success: false,
				message:
					"Your password has changed. Please log in again.",
			});
		}

		req.user = {
			userId: user._id.toString(),
			role: user.role,
			permissions: user.permissions,
		};

		next();
	} catch (error) {
		if (error.name === "TokenExpiredError") {
			return res.status(401).json({
				success: false,
				message: "Authentication token has expired.",
			});
		}

		if (error.name === "JsonWebTokenError") {
			return res.status(401).json({
				success: false,
				message: "Authentication token is invalid.",
			});
		}

		console.error("Authentication error:", error);

		return res.status(500).json({
			success: false,
			message: "Internal server error.",
		});
	}
};