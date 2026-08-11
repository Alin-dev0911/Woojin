import multer from "multer";

import ApiResponse from "../utils/ApiResponse.js";

const errorMiddleware = (err, req, res, next) => {
	console.error(err);

	if (err instanceof multer.MulterError) {
		if (err.code === "LIMIT_FILE_SIZE") {
			return res.status(400).json({
				success: false,
				message: "Image size must not exceed 5 MB.",
				data: null,
			});
		}

		if (err.code === "LIMIT_FILE_COUNT") {
			return res.status(400).json({
				success: false,
				message: "A maximum of 10 images is allowed.",
				data: null,
			});
		}

		return res.status(400).json({
			success: false,
			message: err.message,
			data: null,
		});
	}

	if (
		err.message ===
		"Only JPG, JPEG, PNG, and WebP images are allowed."
	) {
		return res.status(400).json({
			success: false,
			message: err.message,
			data: null,
		});
	}

	return res.status(err.statusCode || 500).json(
		new ApiResponse(
			false,
			err.message || "Internal server error.",
			null,
		),
	);
};

export default errorMiddleware;