import "dotenv/config";

import connectDatabase from "../config/database.js";
import User from "../models/User.js";

const createSuperAdmin = async () => {
	try {
		await connectDatabase();

		const {
			SUPER_ADMIN_FULL_NAME,
			SUPER_ADMIN_USERNAME,
			SUPER_ADMIN_EMAIL,
			SUPER_ADMIN_PASSWORD,
		} = process.env;

		if (
			!SUPER_ADMIN_FULL_NAME ||
			!SUPER_ADMIN_USERNAME ||
			!SUPER_ADMIN_EMAIL ||
			!SUPER_ADMIN_PASSWORD
		) {
			throw new Error(
				"Missing SUPER_ADMIN configuration in the .env file.",
			);
		}

		const existingSuperAdmin = await User.findOne({
			role: "SUPER_ADMIN",
			isDeleted: false,
		});

		if (existingSuperAdmin) {
	existingSuperAdmin.password = SUPER_ADMIN_PASSWORD;
	existingSuperAdmin.failedLoginAttempts = 0;
	existingSuperAdmin.loginLockedUntil = null;
	existingSuperAdmin.isActive = true;
	existingSuperAdmin.isLocked = false;
	existingSuperAdmin.lockReason = "";

	await existingSuperAdmin.save();

	console.log("Super admin password updated successfully.");
	console.log(`Username: ${existingSuperAdmin.username}`);

	process.exit(0);
}

		const duplicatedAccount = await User.findOne({
			$or: [
				{
					username: SUPER_ADMIN_USERNAME.toLowerCase(),
				},
				{
					email: SUPER_ADMIN_EMAIL.toLowerCase(),
				},
			],
		});

		if (duplicatedAccount) {
			throw new Error(
				"Username or email is already in use.",
			);
		}

		const superAdminData = User.createSuperAdminData({
			fullName: SUPER_ADMIN_FULL_NAME,
			username: SUPER_ADMIN_USERNAME,
			email: SUPER_ADMIN_EMAIL,
			password: SUPER_ADMIN_PASSWORD,
		});

		const superAdmin = await User.create(superAdminData);

		console.log("Super admin account created successfully.");
		console.log(`ID: ${superAdmin._id}`);
		console.log(`Username: ${superAdmin.username}`);
		console.log(`Email: ${superAdmin.email}`);

		process.exit(0);
	} catch (error) {
		console.error("Failed to create super admin account.");
		console.error(error.message);

		process.exit(1);
	}
};

createSuperAdmin();