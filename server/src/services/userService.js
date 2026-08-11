import crypto from "crypto";

import User from "../models/User.js";

const normalizeUsername = (username) => {
	return username.trim().toLowerCase();
};

const normalizeEmail = (email) => {
	return email.trim().toLowerCase();
};

export const getStaffList = async ({
	page = 1,
	limit = 10,
	search = "",
	status = "",
}) => {
	const parsedPage = Math.max(Number(page) || 1, 1);
	const parsedLimit = Math.min(
		Math.max(Number(limit) || 10, 1),
		100,
	);

	const query = {
		role: "STAFF",
		isDeleted: false,
	};

	if (search.trim()) {
		const searchPattern = new RegExp(search.trim(), "i");

		query.$or = [
			{ fullName: searchPattern },
			{ username: searchPattern },
			{ email: searchPattern },
			{ department: searchPattern },
			{ position: searchPattern },
		];
	}

	if (status === "active") {
		query.isActive = true;
		query.isLocked = false;
	}

	if (status === "inactive") {
		query.isActive = false;
	}

	if (status === "locked") {
		query.isLocked = true;
	}

	const [users, total] = await Promise.all([
		User.find(query)
			.sort({ createdAt: -1 })
			.skip((parsedPage - 1) * parsedLimit)
			.limit(parsedLimit),
		User.countDocuments(query),
	]);

	return {
		users: users.map((user) => user.toSafeObject()),
		pagination: {
			page: parsedPage,
			limit: parsedLimit,
			total,
			totalPages: Math.ceil(total / parsedLimit),
		},
	};
};

export const getStaffById = async (staffId) => {
	const staff = await User.findOne({
		_id: staffId,
		role: "STAFF",
		isDeleted: false,
	});

	if (!staff) {
		const error = new Error("Staff account not found.");
		error.statusCode = 404;
		throw error;
	}

	return staff;
};

export const createStaffAccount = async ({
	payload,
	createdBy,
}) => {
	const {
		fullName,
		username,
		email,
		password,
		phone = "",
		position = "",
		department = "",
		permissions,
	} = payload;

	const normalizedUsername = normalizeUsername(username);
	const normalizedEmail = normalizeEmail(email);

	const duplicatedAccount = await User.findOne({
		$or: [
			{ username: normalizedUsername },
			{ email: normalizedEmail },
		],
	});

	if (duplicatedAccount) {
		const error = new Error(
			"Username or email is already in use.",
		);
		error.statusCode = 409;
		throw error;
	}

	const staff = await User.create({
		fullName,
		username: normalizedUsername,
		email: normalizedEmail,
		password,
		role: "STAFF",
		phone,
		position,
		department,
		permissions,
		createdBy,
		isActive: true,
		isLocked: false,
		mustChangePassword: true,
	});

	return staff;
};

export const updateStaffAccount = async ({
	staffId,
	payload,
}) => {
	const staff = await getStaffById(staffId);

	const {
		fullName,
		username,
		email,
		phone,
		position,
		department,
		permissions,
		isActive,
	} = payload;

	if (username !== undefined) {
		const normalizedUsername = normalizeUsername(username);

		const usernameExists = await User.findOne({
			_id: { $ne: staff._id },
			username: normalizedUsername,
		});

		if (usernameExists) {
			const error = new Error(
				"Username is already in use.",
			);
			error.statusCode = 409;
			throw error;
		}

		staff.username = normalizedUsername;
	}

	if (email !== undefined) {
		const normalizedEmail = normalizeEmail(email);

		const emailExists = await User.findOne({
			_id: { $ne: staff._id },
			email: normalizedEmail,
		});

		if (emailExists) {
			const error = new Error(
				"Email is already in use.",
			);
			error.statusCode = 409;
			throw error;
		}

		staff.email = normalizedEmail;
	}

	if (fullName !== undefined) {
		staff.fullName = fullName;
	}

	if (phone !== undefined) {
		staff.phone = phone;
	}

	if (position !== undefined) {
		staff.position = position;
	}

	if (department !== undefined) {
		staff.department = department;
	}

	if (permissions !== undefined) {
		staff.permissions = permissions;
	}

	if (isActive !== undefined) {
		staff.isActive = Boolean(isActive);
	}

	await staff.save();

	return staff;
};

export const lockStaffAccount = async ({
	staffId,
	reason = "",
}) => {
	const staff = await getStaffById(staffId);

	staff.isLocked = true;
	staff.lockReason = reason.trim();
	staff.loginLockedUntil = null;
	staff.failedLoginAttempts = 0;

	await staff.save();

	return staff;
};

export const unlockStaffAccount = async (staffId) => {
	const staff = await getStaffById(staffId);

	staff.isLocked = false;
	staff.lockReason = "";
	staff.loginLockedUntil = null;
	staff.failedLoginAttempts = 0;

	await staff.save();

	return staff;
};

export const deleteStaffAccount = async ({
	staffId,
	deletedBy,
}) => {
	const staff = await getStaffById(staffId);

	staff.isDeleted = true;
	staff.deletedAt = new Date();
	staff.deletedBy = deletedBy;
	staff.isActive = false;
	staff.isLocked = true;
	staff.lockReason = "Account deleted.";

	await staff.save();

	return staff;
};

export const resetStaffPassword = async (staffId) => {
	const staff = await getStaffById(staffId);

	const temporaryPassword = crypto
		.randomBytes(9)
		.toString("base64url");

	staff.password = temporaryPassword;
	staff.mustChangePassword = true;
	staff.failedLoginAttempts = 0;
	staff.loginLockedUntil = null;
	staff.isLocked = false;
	staff.lockReason = "";

	await staff.save();

	return {
		staff,
		temporaryPassword,
	};
};