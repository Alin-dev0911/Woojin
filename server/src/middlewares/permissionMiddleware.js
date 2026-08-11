export const requirePermission = (
	resource,
	action,
) => {
	return (req, res, next) => {
		// SUPER_ADMIN luôn có toàn quyền
		if (req.user.role === "SUPER_ADMIN") {
			return next();
		}

		const resourcePermission =
			req.user.permissions?.[resource];

		if (!resourcePermission) {
			return res.status(403).json({
				success: false,
				message: "Access denied.",
			});
		}

		if (!resourcePermission[action]) {
			return res.status(403).json({
				success: false,
				message:
					"You do not have permission to perform this action.",
			});
		}

		next();
	};
};