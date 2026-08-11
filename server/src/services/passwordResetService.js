import crypto from "crypto";

import PasswordResetToken from "../models/PasswordResetToken.js";
import RefreshToken from "../models/RefreshToken.js";
import User from "../models/User.js";
import ApiError from "../utils/ApiError.js";

const hashToken = (token) => {
	return crypto
		.createHash("sha256")
		.update(token)
		.digest("hex");
};

export const createSuperAdminResetLink = async (account) => {
	const normalizedAccount = account.trim().toLowerCase();

	const user = await User.findOne({
		role: "SUPER_ADMIN",
		isDeleted: false,
		$or: [
			{ username: normalizedAccount },
			{ email: normalizedAccount },
		],
	});

	// Public endpoint should not reveal whether the account exists.
	if (!user) {
		return null;
	}

	await PasswordResetToken.deleteMany({
		user: user._id,
		usedAt: null,
	});

	const rawToken = crypto.randomBytes(32).toString("hex");
	const tokenHash = hashToken(rawToken);

	const expiresInMinutes = Number(
		process.env.PASSWORD_RESET_EXPIRES_MINUTES || 20,
	);

	await PasswordResetToken.create({
		user: user._id,
		tokenHash,
		expiresAt: new Date(
			Date.now() + expiresInMinutes * 60 * 1000,
		),
	});

	const appUrl =
		process.env.APP_URL || "http://localhost:5173";

	return `${appUrl}/reset-password?token=${rawToken}`;
};

export const resetSuperAdminPassword = async ({
	token,
	newPassword,
}) => {
	const tokenHash = hashToken(token);

	const resetToken = await PasswordResetToken.findOne({
	tokenHash,
	usedAt: null,
	expiresAt: { $gt: new Date() },
});

if (!resetToken) {
	throw new ApiError(
		400,
		"Password reset token is invalid or has expired.",
	);
}

const user = await User.findById(resetToken.user)
	.select("+password");


	if (
		user.role !== "SUPER_ADMIN" ||
		user.isDeleted
	) {
		throw new ApiError(
			400,
			"Password reset token is invalid.",
		);
	}

	const isSamePassword =
		await user.comparePassword(newPassword);

	if (isSamePassword) {
		throw new ApiError(
			400,
			"New password must be different from the current password.",
		);
	}

	user.password = newPassword;
	user.mustChangePassword = false;
	user.failedLoginAttempts = 0;
	user.loginLockedUntil = null;
	user.isLocked = false;
	user.lockReason = "";

	await user.save();

	resetToken.usedAt = new Date();
	await resetToken.save();

	await RefreshToken.deleteMany({
		user: user._id,
	});
};