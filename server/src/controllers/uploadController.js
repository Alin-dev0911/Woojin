import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";

import {
	deleteCloudinaryImage,
	uploadImageBuffer,
	uploadMultipleImageBuffers,
} from "../services/uploadService.js";

const allowedFolders = new Set([
	"woojin/products",
	"woojin/categories",
	"woojin/users",
	"woojin/posts",
	"woojin/home",
	"woojin/about",
	"woojin/uploads",
]);

const resolveFolder = (folder) => {
	if (!folder) {
		return "woojin/uploads";
	}

	const normalizedFolder = folder.trim();

	if (!allowedFolders.has(normalizedFolder)) {
		throw new ApiError(
			400,
			"Upload folder is invalid.",
		);
	}

	return normalizedFolder;
};

export const uploadSingleImage = asyncHandler(
	async (req, res) => {
		if (!req.file) {
			throw new ApiError(
				400,
				"Image file is required.",
			);
		}

		const folder = resolveFolder(
			req.body.folder,
		);

		const image = await uploadImageBuffer({
			buffer: req.file.buffer,
			folder,
		});

		return res.status(201).json(
			new ApiResponse(
				true,
				"Image uploaded successfully.",
				{ image },
			),
		);
	},
);

export const uploadMultipleImages = asyncHandler(
	async (req, res) => {
		if (!req.files?.length) {
			throw new ApiError(
				400,
				"At least one image is required.",
			);
		}

		const folder = resolveFolder(
			req.body.folder,
		);

		const images =
			await uploadMultipleImageBuffers({
				files: req.files,
				folder,
			});

		return res.status(201).json(
			new ApiResponse(
				true,
				"Images uploaded successfully.",
				{ images },
			),
		);
	},
);

export const deleteUploadedImage = asyncHandler(
	async (req, res) => {
		const { publicId } = req.body;

		if (!publicId) {
			throw new ApiError(
				400,
				"Image public ID is required.",
			);
		}

		await deleteCloudinaryImage(publicId);

		return res.status(200).json(
			new ApiResponse(
				true,
				"Image deleted successfully.",
			),
		);
	},
);