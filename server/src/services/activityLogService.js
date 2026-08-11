import ActivityLog from "../models/ActivityLog.js";

export const createActivityLog = async ({
	user,
	module,
	action,
	targetId = null,
	description = "",
	ipAddress = "",
}) => {
	return ActivityLog.create({
		user,
		module,
		action,
		targetId,
		description,
		ipAddress,
	});
};
export const getActivityLogs = async ({
	page = 1,
	limit = 20,
	search = "",
	module = "",
	action = "",
}) => {
	const query = {};

	if (module) {
		query.module = module;
	}

	if (action) {
		query.action = action;
	}

	if (search) {
		query.description = {
			$regex: search,
			$options: "i",
		};
	}

	const skip = (page - 1) * limit;

	const [logs, totalItems] = await Promise.all([
		ActivityLog.find(query)
			.populate(
				"user",
				"fullName username"
			)
			.sort({
				createdAt: -1,
			})
			.skip(skip)
			.limit(limit),

		ActivityLog.countDocuments(query),
	]);

	return {
		logs,
		pagination: {
			page,
			limit,
			totalItems,
			totalPages: Math.ceil(totalItems / limit),
		},
	};
};