import RefreshToken from "../models/RefreshToken.js";
import ApiError from "../utils/ApiError.js";
import User from "../models/User.js";

export const changePassword = async ({
	userId,
	currentPassword,
	newPassword,
}) => {
	const user = await User.findOne({
		_id: userId,
		isDeleted: false,
	}).select("+password");

	if (!user) {
		throw new ApiError(404, "User not found.");
	}

	const isCurrentPasswordValid =
		await user.comparePassword(currentPassword);

	if (!isCurrentPasswordValid) {
		throw new ApiError(
			400,
			"Current password is incorrect.",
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

	await user.save();

	await RefreshToken.deleteMany({
		user: user._id,
	});

	return user;
};