import RefreshToken from "../models/RefreshToken.js";
import User from "../models/User.js";
import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import { deleteCloudinaryImage, uploadImageBuffer } from "../services/uploadService.js";
import ApiError from "../utils/ApiError.js";
import { changePassword } from "../services/authService.js";
import {
	generateAccessToken,
	generateRefreshToken,
	hashToken,
	revokeRefreshToken,
	saveRefreshToken,
	verifyRefreshToken,
} from "../services/token.service.js";

import {
	clearRefreshTokenCookie,
	getRefreshTokenCookieName,
	setRefreshTokenCookie,
} from "../utils/cookies.js";

import {
	getClientIp,
	getUserAgent,
} from "../utils/request.js";
import {
	createSuperAdminResetLink,
	resetSuperAdminPassword,
} from "../services/passwordResetService.js";


const MAX_FAILED_LOGIN_ATTEMPTS = 5;
const LOGIN_LOCK_DURATION_MINUTES = 15;

export const login = async (req, res) => {
	console.log("Login body:", req.body);
	try {
		const { username, password } = req.body ?? {};
		if (!username || !password) {
			return res.status(400).json({
				success: false,
				message: "Username and password are required.",
			});
		}

		const normalizedUsername = username
			.trim()
			.toLowerCase();

		const user = await User.findOne({
			username: normalizedUsername,
			isDeleted: false,
		}).select("+password");

		if (!user) {
			return res.status(401).json({
				success: false,
				message: "Invalid username or password.",
			});
		}

		if (!user.isActive) {
			return res.status(403).json({
				success: false,
				message: "This account is inactive.",
			});
		}

		if (user.isLocked) {
			return res.status(403).json({
				success: false,
				message: "This account has been locked.",
			});
		}

		if (user.isTemporarilyLocked()) {
			return res.status(429).json({
				success: false,
				message:
					"Too many failed login attempts. Please try again later.",
				data: {
					loginLockedUntil: user.loginLockedUntil,
				},
			});
		}

		if (
			user.loginLockedUntil &&
			user.loginLockedUntil.getTime() <= Date.now()
		) {
			user.failedLoginAttempts = 0;
			user.loginLockedUntil = null;
		}

		const isPasswordValid =
			await user.comparePassword(password);

		if (!isPasswordValid) {
			user.failedLoginAttempts += 1;

			if (
				user.failedLoginAttempts >=
				MAX_FAILED_LOGIN_ATTEMPTS
			) {
				user.loginLockedUntil = new Date(
					Date.now() +
						LOGIN_LOCK_DURATION_MINUTES *
							60 *
							1000,
				);
			}

			await user.save();

			return res.status(401).json({
				success: false,
				message: "Invalid username or password.",
			});
		}

		const ipAddress = getClientIp(req);
		const userAgent = getUserAgent(req);

		user.failedLoginAttempts = 0;
		user.loginLockedUntil = null;
		user.lastLoginAt = new Date();
		user.lastLoginIp = ipAddress;

		await user.save();

		const accessToken = generateAccessToken(user);
		const refreshToken = generateRefreshToken(user);

		await saveRefreshToken({
			user,
			refreshToken,
			ipAddress,
			userAgent,
		});

		setRefreshTokenCookie(res, refreshToken);

		return res.status(200).json({
			success: true,
			message: "Login successful.",
			data: {
				accessToken,
				mustChangePassword: user.mustChangePassword,
				user: user.toSafeObject(),
			},
		});
	} catch (error) {
		console.error("Login error:", error);

		return res.status(500).json({
			success: false,
			message: "Internal server error.",
		});
	}
};

export const refreshAccessToken = async (req, res) => {
	try {
		const cookieName = getRefreshTokenCookieName();
		const currentRefreshToken = req.cookies[cookieName];

		if (!currentRefreshToken) {
			return res.status(401).json({
				success: false,
				message: "Refresh token is required.",
			});
		}

		const decodedToken = verifyRefreshToken(
			currentRefreshToken,
		);

		if (decodedToken.type !== "refresh") {
			return res.status(401).json({
				success: false,
				message: "Invalid refresh token.",
			});
		}

		const currentTokenHash = hashToken(
			currentRefreshToken,
		);

		const storedToken = await RefreshToken.findOne({
			tokenHash: currentTokenHash,
			user: decodedToken.userId,
		});

		if (!storedToken || !storedToken.isActive()) {
			clearRefreshTokenCookie(res);

			return res.status(401).json({
				success: false,
				message:
					"Refresh token is invalid or has expired.",
			});
		}

		const user = await User.findOne({
			_id: decodedToken.userId,
			isDeleted: false,
		});

		if (!user || !user.isActive || user.isLocked) {
			clearRefreshTokenCookie(res);

			return res.status(403).json({
				success: false,
				message: "This account cannot access the system.",
			});
		}

		const newAccessToken = generateAccessToken(user);
		const newRefreshToken = generateRefreshToken(user);

		const ipAddress = getClientIp(req);
		const userAgent = getUserAgent(req);

		await saveRefreshToken({
			user,
			refreshToken: newRefreshToken,
			ipAddress,
			userAgent,
		});

		await revokeRefreshToken({
			refreshToken: currentRefreshToken,
			ipAddress,
			replacedByToken: newRefreshToken,
		});

		setRefreshTokenCookie(res, newRefreshToken);

		return res.status(200).json({
			success: true,
			message: "Access token refreshed successfully.",
			data: {
				accessToken: newAccessToken,
			},
		});
	} catch (error) {
		clearRefreshTokenCookie(res);

		if (
			error.name === "TokenExpiredError" ||
			error.name === "JsonWebTokenError"
		) {
			return res.status(401).json({
				success: false,
				message:
					"Refresh token is invalid or has expired.",
			});
		}

		console.error("Refresh token error:", error);

		return res.status(500).json({
			success: false,
			message: "Internal server error.",
		});
	}
};
export const updateCurrentUserAvatar = asyncHandler(async (req, res) => {
	const user = await User.findOne({
		_id: req.user.userId,
		isDeleted: false,
	});

	if (!user) {
		throw new ApiError(404, "User not found.");
	}

	if (!req.file) {
		throw new ApiError(400, "Avatar image is required.");
	}

	const uploadedImage = await uploadImageBuffer({
		buffer: req.file.buffer,
		folder: "woojin/users/avatars",
	});

	const oldPublicId = user.avatar?.publicId;

	user.avatar = {
		url: uploadedImage.url,
		publicId: uploadedImage.publicId,
	};

	await user.save();

	if (oldPublicId) {
		try {
			await deleteCloudinaryImage(oldPublicId);
		} catch (error) {
			console.error("Failed to delete old avatar:", error);
		}
	}

	return res.status(200).json(
		new ApiResponse(true, "Avatar updated successfully.", {
			user: user.toSafeObject(),
		}),
	);
});
export const logout = async (req, res) => {
	try {
		const cookieName = getRefreshTokenCookieName();
		const refreshToken = req.cookies[cookieName];

		if (refreshToken) {
			await revokeRefreshToken({
				refreshToken,
				ipAddress: getClientIp(req),
			});
		}

		clearRefreshTokenCookie(res);

		return res.status(200).json({
			success: true,
			message: "Logout successful.",
		});
	} catch (error) {
		console.error("Logout error:", error);

		clearRefreshTokenCookie(res);

		return res.status(500).json({
			success: false,
			message: "Internal server error.",
		});
	}
};

export const getCurrentUser = async (req, res) => {
	try {
		const user = await User.findOne({
			_id: req.user.userId,
			isDeleted: false,
		});

		if (!user) {
			return res.status(404).json({
				success: false,
				message: "User not found.",
			});
		}

		return res.status(200).json({
			success: true,
			data: {
				user: user.toSafeObject(),
			},
		});
	} catch (error) {
		console.error("Get current user error:", error);

		return res.status(500).json({
			success: false,
			message: "Internal server error.",
		});
	}
};
export const changeUserPassword = asyncHandler(
	async (req, res) => {
		await changePassword({
			userId: req.user.userId,
			...req.body,
		});

		res.clearCookie("refreshToken");

		return res.status(200).json(
			new ApiResponse(
				true,
				"Password changed successfully.",
			),
		);
	},
);
export const forgotPassword = asyncHandler(
	async (req, res) => {
		const resetLink =
			await createSuperAdminResetLink(
				req.body.account,
			);

		const data =
			process.env.NODE_ENV === "production"
				? null
				: { resetLink };

		return res.status(200).json(
			new ApiResponse(
				true,
				"If the account exists, password reset instructions have been created.",
				data,
			),
		);
	},
);

export const resetPassword = asyncHandler(
	async (req, res) => {
		await resetSuperAdminPassword({
			token: req.body.token,
			newPassword: req.body.newPassword,
		});

		clearRefreshTokenCookie(res);

		return res.status(200).json(
			new ApiResponse(
				true,
				"Password reset successfully. Please log in again.",
			),
		);
	},
);
