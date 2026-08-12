import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import Product from "../models/Product.js";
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
export const getProducts = asyncHandler(async (req, res) => {
	const { type = "", category = "", featured, search = "", page = 1, limit = 20 } = req.query;

	const parsedPage = Math.max(Number(page) || 1, 1);

	const parsedLimit = Math.min(Math.max(Number(limit) || 20, 1), 100);

	const query = {
		isActive: true,
		isDeleted: false,
	};

	if (type && ["BEAUTY", "MEDICAL", "TRADE"].includes(type)) {
		query.type = type;
	}

	if (category) {
		query.category = category;
	}

	if (featured !== undefined) {
		query.featured = String(featured) === "true";
	}

	if (search.trim()) {
		const regex = new RegExp(search.trim(), "i");

		query.$or = [{ name: regex }, { shortDescription: regex }, { description: regex }];
	}

	const [products, totalItems] = await Promise.all([
		Product.find(query)
			.populate("category", "name slug type")
			.sort({
				displayOrder: 1,
				createdAt: -1,
			})
			.skip((parsedPage - 1) * parsedLimit)
			.limit(parsedLimit),

		Product.countDocuments(query),
	]);

	return res.status(200).json(
		new ApiResponse(true, "Public products retrieved successfully.", {
			products: products.map((product) => product.toSafeObject()),

			pagination: {
				page: parsedPage,
				limit: parsedLimit,
				totalItems,
				totalPages: Math.ceil(totalItems / parsedLimit),
			},
		}),
	);
});

export const getProductBySlug = asyncHandler(async (req, res) => {
	const product = await Product.findOne({
		slug: req.params.slug,
		isActive: true,
		isDeleted: false,
	}).populate("category", "name slug type");

	if (!product) {
		return res.status(404).json(new ApiResponse(false, "Product not found."));
	}

	return res.status(200).json(
		new ApiResponse(true, "Product retrieved successfully.", {
			product: product.toSafeObject(),
		}),
	);
});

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
