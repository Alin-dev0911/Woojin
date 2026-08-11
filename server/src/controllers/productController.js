import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";

import {
	createProduct as createProductService,
	getProductList as getProductListService,
	getProductById,
	updateProduct as updateProductService,
	deleteProduct as deleteProductService,
	removeProductImage as removeProductImageService,
	addProductImages as addProductImagesService,
	updateProductThumbnail as updateProductThumbnailService,


} from "../services/productService.js";

import {
	createActivityLog,
} from "../services/activityLogService.js";
export const getProducts = async (req, res) => {
	try {
		const products = await Product.find({ isActive: true }).sort({
			createdAt: -1,
		});

		res.status(200).json({
			success: true,
			count: products.length,
			data: products,
		});
	} catch (error) {
		res.status(500).json({
			success: false,
			message: "Không thể lấy danh sách sản phẩm",
			error: error.message,
		});
	}
};

export const getProductBySlug = async (req, res) => {
	try {
		const product = await Product.findOne({
			slug: req.params.slug,
			isActive: true,
		});

		if (!product) {
			return res.status(404).json({
				success: false,
				message: "Không tìm thấy sản phẩm",
			});
		}

		res.status(200).json({
			success: true,
			data: product,
		});
	} catch (error) {
		res.status(500).json({
			success: false,
			message: "Không thể lấy chi tiết sản phẩm",
			error: error.message,
		});
	}
};

export const createProduct =
	asyncHandler(async (req, res) => {
		const product =
			await createProductService({
				payload: req.body,
				createdBy:
					req.user.userId,
			});
		await createActivityLog({
			user: req.user.userId,
			module: "PRODUCT",
			action: "CREATE",
			targetId: product._id,
			description: `Created product "${product.name}".`,
			ipAddress: req.ip,
		});
		return res
			.status(201)
			.json(
				new ApiResponse(
					true,
					"Product created successfully.",
					{
						product:
							product.toSafeObject(),
					},
				),
			);
	});
	export const getProductList = asyncHandler(
	async (req, res) => {
		const result =
			await getProductListService(
				req.query,
			);

		return res.status(200).json(
			new ApiResponse(
				true,
				"Products retrieved successfully.",
				{
					products:
						result.products.map(
							(product) =>
								product.toSafeObject(),
						),
					pagination:
						result.pagination,
				},
			),
		);
	},
);
export const getProductDetail = asyncHandler(
	async (req, res) => {
		const product = await getProductById(
			req.params.id,
		);

		return res.status(200).json(
			new ApiResponse(
				true,
				"Product retrieved successfully.",
				{
					product: product.toSafeObject(),
				},
			),
		);
	},
);
export const updateProduct = asyncHandler(
	async (req, res) => {
		const product = await updateProductService({
			productId: req.params.id,
			payload: req.body,
			updatedBy: req.user.userId,
		});
		await createActivityLog({
			user: req.user.userId,
			module: "PRODUCT",
			action: "UPDATE",
			targetId: product._id,
			description: `Updated product "${product.name}".`,
			ipAddress: req.ip,
		});
		return res.status(200).json(
			new ApiResponse(
				true,
				"Product updated successfully.",
				{
					product: product.toSafeObject(),
				},
			),
		);
	},
);
export const deleteProduct = asyncHandler(
	async (req, res) => {
		const product = await deleteProductService({
			productId: req.params.id,
			deletedBy: req.user.userId,
		});

		await createActivityLog({
			user: req.user.userId,
			module: "PRODUCT",
			action: "DELETE",
			targetId: product._id,
			description: `Deleted product "${product.name}".`,
			ipAddress: req.ip,
		});

		return res.status(200).json(
			new ApiResponse(
				true,
				"Product deleted successfully.",
			),
		);
	},
);
export const removeProductImage = asyncHandler(
	async (req, res) => {
		const product =
			await removeProductImageService({
				productId: req.params.id,
				publicId: req.body.publicId,
				updatedBy: req.user.userId,
			});
			await createActivityLog({
				user: req.user.userId,
				module: "PRODUCT",
				action: "REMOVE_IMAGE",
				targetId: product._id,
				description: `Removed an image from product "${product.name}".`,
				ipAddress: req.ip,
			});
		return res.status(200).json(
			new ApiResponse(
				true,
				"Product image removed successfully.",
				{
					product:
						product.toSafeObject(),
				},
			),
		);
	},
);
export const addProductImages = asyncHandler(
	async (req, res) => {
		const product =
			await addProductImagesService({
				productId: req.params.id,
				files: req.files,
				alt: req.body.alt || "",
				updatedBy: req.user.userId,
			});
			await createActivityLog({
				user: req.user.userId,
				module: "PRODUCT",
				action: "ADD_IMAGES",
				targetId: product._id,
				description: `Added ${req.files.length} image(s) to product "${product.name}".`,
				ipAddress: req.ip,
			});
		return res.status(201).json(
			new ApiResponse(
				true,
				"Product images uploaded successfully.",
				{
					product:
						product.toSafeObject(),
				},
			),
		);
	},
);
export const updateProductThumbnail = asyncHandler(
	async (req, res) => {
		const product =
			await updateProductThumbnailService({
				productId: req.params.id,
				file: req.file,
				alt: req.body.alt || "",
				updatedBy: req.user.userId,
			});
			await createActivityLog({
				user: req.user.userId,
				module: "PRODUCT",
				action: "UPDATE_THUMBNAIL",
				targetId: product._id,
				description: `Updated thumbnail for product "${product.name}".`,
				ipAddress: req.ip,
			});
		return res.status(200).json(
			new ApiResponse(
				true,
				"Product thumbnail updated successfully.",
				{
					product: product.toSafeObject(),
				},
			),
		);
	},
);