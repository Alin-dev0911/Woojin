import {
	createStaffAccount,
	deleteStaffAccount,
	getStaffById,
	getStaffList,
	lockStaffAccount,
	resetStaffPassword,
	unlockStaffAccount,
	updateStaffAccount,
} from "../services/userService.js";

const handleControllerError = (error, res, action) => {
	console.error(`${action} error:`, error);

	return res.status(error.statusCode || 500).json({
		success: false,
		message:
			error.statusCode
				? error.message
				: "Internal server error.",
	});
};

export const getUsers = async (req, res) => {
	try {
		const result = await getStaffList(req.query);

		return res.status(200).json({
			success: true,
			data: result,
		});
	} catch (error) {
		return handleControllerError(
			error,
			res,
			"Get users",
		);
	}
};

export const getUserById = async (req, res) => {
	try {
		const staff = await getStaffById(req.params.id);

		return res.status(200).json({
			success: true,
			data: {
				user: staff.toSafeObject(),
			},
		});
	} catch (error) {
		return handleControllerError(
			error,
			res,
			"Get user",
		);
	}
};

export const createUser = async (req, res) => {
	try {
		const staff = await createStaffAccount({
			payload: req.body,
			createdBy: req.user.userId,
		});

		return res.status(201).json({
			success: true,
			message: "Staff account created successfully.",
			data: {
				user: staff.toSafeObject(),
			},
		});
	} catch (error) {
		return handleControllerError(
			error,
			res,
			"Create user",
		);
	}
};

export const updateUser = async (req, res) => {
	try {
		const staff = await updateStaffAccount({
			staffId: req.params.id,
			payload: req.body,
		});

		return res.status(200).json({
			success: true,
			message: "Staff account updated successfully.",
			data: {
				user: staff.toSafeObject(),
			},
		});
	} catch (error) {
		return handleControllerError(
			error,
			res,
			"Update user",
		);
	}
};

export const lockUser = async (req, res) => {
	try {
		const staff = await lockStaffAccount({
			staffId: req.params.id,
			reason: req.body?.reason || "",
		});

		return res.status(200).json({
			success: true,
			message: "Staff account locked successfully.",
			data: {
				user: staff.toSafeObject(),
			},
		});
	} catch (error) {
		return handleControllerError(
			error,
			res,
			"Lock user",
		);
	}
};

export const unlockUser = async (req, res) => {
	try {
		const staff = await unlockStaffAccount(req.params.id);

		return res.status(200).json({
			success: true,
			message: "Staff account unlocked successfully.",
			data: {
				user: staff.toSafeObject(),
			},
		});
	} catch (error) {
		return handleControllerError(
			error,
			res,
			"Unlock user",
		);
	}
};

export const removeUser = async (req, res) => {
	try {
		await deleteStaffAccount({
			staffId: req.params.id,
			deletedBy: req.user.userId,
		});

		return res.status(200).json({
			success: true,
			message: "Staff account deleted successfully.",
		});
	} catch (error) {
		return handleControllerError(
			error,
			res,
			"Delete user",
		);
	}
};

export const resetUserPassword = async (req, res) => {
	try {
		const { staff, temporaryPassword } =
			await resetStaffPassword(req.params.id);

		return res.status(200).json({
			success: true,
			message: "Staff password reset successfully.",
			data: {
				temporaryPassword,
				user: staff.toSafeObject(),
			},
		});
	} catch (error) {
		return handleControllerError(
			error,
			res,
			"Reset user password",
		);
	}
};