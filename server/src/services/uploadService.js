import { Readable } from "stream";

import cloudinary from "../config/cloudinary.js";
import ApiError from "../utils/ApiError.js";

export const uploadImageBuffer = ({
	buffer,
	folder = "woojin/uploads",
}) => {
	return new Promise((resolve, reject) => {
		const uploadStream =
			cloudinary.uploader.upload_stream(
				{
					folder,
					resource_type: "image",
					use_filename: true,
					unique_filename: true,
					overwrite: false,
					transformation: [
						{
							fetch_format: "auto",
							quality: "auto",
						},
					],
				},
				(error, result) => {
					if (error) {
						console.error(
							"Cloudinary upload error:",
							error,
						);

						return reject(
							new ApiError(
								500,
								"Image upload failed.",
							),
						);
					}

					return resolve({
						url: result.secure_url,
						publicId: result.public_id,
						width: result.width,
						height: result.height,
						format: result.format,
						bytes: result.bytes,
					});
				},
			);

		Readable.from(buffer).pipe(uploadStream);
	});
};

export const uploadMultipleImageBuffers = async ({
	files,
	folder = "woojin/uploads",
}) => {
	return Promise.all(
		files.map((file) =>
			uploadImageBuffer({
				buffer: file.buffer,
				folder,
			}),
		),
	);
};

export const deleteCloudinaryImage = async (
	publicId,
) => {
	if (!publicId) {
		throw new ApiError(
			400,
			"Image public ID is required.",
		);
	}

	const result = await cloudinary.uploader.destroy(
		publicId,
		{
			resource_type: "image",
			invalidate: true,
		},
	);

	if (
		result.result !== "ok" &&
		result.result !== "not found"
	) {
		throw new ApiError(
			500,
			"Image deletion failed.",
		);
	}

	return result;
};