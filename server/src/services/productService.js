import Product from "../models/Product.js";
import Category from "../models/Category.js";
import ApiError from "../utils/ApiError.js";
import {
	deleteCloudinaryImage,
	uploadImageBuffer,
	uploadMultipleImageBuffers,
} from "./uploadService.js";


export const createProduct = async ({
	payload,
	createdBy,
}) => {
	const duplicated =
		await Product.findOne({
			$or: [
				{
					name: payload.name,
				},
				{
					slug: payload.slug,
				},
			],
			isDeleted: false,
		});

	if (duplicated) {
		throw new ApiError(
			409,
			"Product already exists.",
		);
	}

	const category =
		await Category.findOne({
			_id: payload.category,
			isDeleted: false,
		});

	if (!category) {
		throw new ApiError(
			404,
			"Category not found.",
		);
	}

	const product =
		await Product.create({
			...payload,
			createdBy,
		});

	return product;
};
export const getProductList = async ({
	page = 1,
	limit = 10,
	search = "",
	category = "",
	type = "",
	featured,
	isActive,
	sort = "displayOrder",
}) => {
	const parsedPage = Math.max(Number(page) || 1, 1);
	const parsedLimit = Math.min(
		Math.max(Number(limit) || 10, 1),
		100,
	);

	const query = {
		isDeleted: false,
	};

	if (search.trim()) {
		const searchPattern = new RegExp(
			search.trim(),
			"i",
		);

		query.$or = [
			{ name: searchPattern },
			{ slug: searchPattern },
			{ shortDescription: searchPattern },
			{ description: searchPattern },
		];
	}

	if (category) {
		query.category = category;
	}

	if (
		type &&
		["BEAUTY", "MEDICAL", "TRADE"].includes(type)
	) {
		query.type = type;
	}

	if (featured === "true") {
		query.featured = true;
	}

	if (featured === "false") {
		query.featured = false;
	}

	if (isActive === "true") {
		query.isActive = true;
	}

	if (isActive === "false") {
		query.isActive = false;
	}

	const sortOptions = {
		displayOrder: {
			displayOrder: 1,
			createdAt: -1,
		},
		newest: {
			createdAt: -1,
		},
		oldest: {
			createdAt: 1,
		},
		nameAsc: {
			name: 1,
		},
		nameDesc: {
			name: -1,
		},
	};

	const selectedSort =
		sortOptions[sort] || sortOptions.displayOrder;

	const [products, totalItems] =
		await Promise.all([
			Product.find(query)
				.populate(
					"category",
					"name slug type",
				)
				.populate(
					"createdBy",
					"fullName username",
				)
				.populate(
					"updatedBy",
					"fullName username",
				)
				.sort(selectedSort)
				.skip(
					(parsedPage - 1) *
						parsedLimit,
				)
				.limit(parsedLimit),

			Product.countDocuments(query),
		]);

	return {
		products,
		pagination: {
			page: parsedPage,
			limit: parsedLimit,
			totalItems,
			totalPages: Math.ceil(
				totalItems / parsedLimit,
			),
		},
	};
};
export const getProductById = async (productId) => {
	const product = await Product.findOne({
		_id: productId,
		isDeleted: false,
	})
		.populate("category", "name slug type")
		.populate("createdBy", "fullName username")
		.populate("updatedBy", "fullName username");

	if (!product) {
		throw new ApiError(404, "Product not found.");
	}

	return product;
};
export const updateProduct = async ({
	productId,
	payload,
	updatedBy,
}) => {
	const product = await Product.findOne({
		_id: productId,
		isDeleted: false,
	});

	if (!product) {
		throw new ApiError(404, "Product not found.");
	}

	const duplicateConditions = [];

	if (payload.name !== undefined) {
		duplicateConditions.push({
			name: payload.name,
		});
	}

	if (payload.slug !== undefined) {
		duplicateConditions.push({
			slug: payload.slug,
		});
	}

	if (duplicateConditions.length > 0) {
		const duplicatedProduct = await Product.findOne({
			_id: { $ne: productId },
			isDeleted: false,
			$or: duplicateConditions,
		});

		if (duplicatedProduct) {
			throw new ApiError(
				409,
				"Product name or slug already exists.",
			);
		}
	}

	if (payload.category !== undefined) {
		const category = await Category.findOne({
			_id: payload.category,
			isDeleted: false,
			isActive: true,
		});

		if (!category) {
			throw new ApiError(
				404,
				"Category not found or inactive.",
			);
		}

		if (
			payload.type !== undefined &&
			category.type !== payload.type
		) {
			throw new ApiError(
				400,
				"Product type must match the category type.",
			);
		}

		if (
			payload.type === undefined &&
			category.type !== product.type
		) {
			throw new ApiError(
				400,
				"The selected category does not match the current product type.",
			);
		}
	}

	if (
		payload.type !== undefined &&
		payload.category === undefined
	) {
		const currentCategory = await Category.findOne({
			_id: product.category,
			isDeleted: false,
		});

		if (
			!currentCategory ||
			currentCategory.type !== payload.type
		) {
			throw new ApiError(
				400,
				"Product type must match the category type.",
			);
		}
	}

	Object.assign(product, payload);
	product.updatedBy = updatedBy;

	await product.save();

	await product.populate([
		{
			path: "category",
			select: "name slug type",
		},
		{
			path: "createdBy",
			select: "fullName username",
		},
		{
			path: "updatedBy",
			select: "fullName username",
		},
	]);

	return product;
};
export const deleteProduct = async ({
	productId,
	deletedBy,
}) => {
	const product = await Product.findOne({
		_id: productId,
		isDeleted: false,
	});

	if (!product) {
		throw new ApiError(
			404,
			"Product not found.",
		);
	}

	product.isDeleted = true;
	product.deletedAt = new Date();
	product.deletedBy = deletedBy;

	await product.save();
};
export const removeProductImage = async ({
	productId,
	publicId,
	updatedBy,
}) => {
	const product = await Product.findOne({
		_id: productId,
		isDeleted: false,
	});

	if (!product) {
		throw new ApiError(
			404,
			"Product not found.",
		);
	}

	const imageExists = product.images.some(
		(image) => image.publicId === publicId,
	);

	if (!imageExists) {
		throw new ApiError(
			404,
			"Product image not found.",
		);
	}

	await deleteCloudinaryImage(publicId);

	product.images = product.images.filter(
		(image) => image.publicId !== publicId,
	);

	product.updatedBy = updatedBy;

	await product.save();

	return product;
};
export const addProductImages = async ({
	productId,
	files,
	alt = "",
	updatedBy,
}) => {
	const product = await Product.findOne({
		_id: productId,
		isDeleted: false,
	});

	if (!product) {
		throw new ApiError(
			404,
			"Product not found.",
		);
	}

	if (!files?.length) {
		throw new ApiError(
			400,
			"At least one image is required.",
		);
	}

	const currentImageCount = product.images.length;
	const newImageCount = files.length;

	if (currentImageCount + newImageCount > 10) {
		throw new ApiError(
			400,
			"A product may contain a maximum of 10 images.",
		);
	}

	const uploadedImages =
		await uploadMultipleImageBuffers({
			files,
			folder: "woojin/products",
		});

	const formattedImages = uploadedImages.map(
		(image) => ({
			url: image.url,
			publicId: image.publicId,
			alt,
		}),
	);

	product.images.push(...formattedImages);
	product.updatedBy = updatedBy;

	await product.save();

	await product.populate([
		{
			path: "category",
			select: "name slug type",
		},
		{
			path: "createdBy",
			select: "fullName username",
		},
		{
			path: "updatedBy",
			select: "fullName username",
		},
	]);

	return product;
};
export const updateProductThumbnail = async ({
	productId,
	file,
	alt = "",
	updatedBy,
}) => {
	const product = await Product.findOne({
		_id: productId,
		isDeleted: false,
	});

	if (!product) {
		throw new ApiError(
			404,
			"Product not found.",
		);
	}

	if (!file) {
		throw new ApiError(
			400,
			"Thumbnail image is required.",
		);
	}

	const uploadedImage = await uploadImageBuffer({
		buffer: file.buffer,
		folder: "woojin/products/thumbnails",
	});

	const oldPublicId = product.thumbnail?.publicId;

	product.thumbnail = {
		url: uploadedImage.url,
		publicId: uploadedImage.publicId,
		alt,
	};

	product.updatedBy = updatedBy;

	await product.save();

	if (oldPublicId) {
		try {
			await deleteCloudinaryImage(oldPublicId);
		} catch (error) {
			console.error(
				"Failed to delete old product thumbnail:",
				error,
			);
		}
	}

	await product.populate([
		{
			path: "category",
			select: "name slug type",
		},
		{
			path: "createdBy",
			select: "fullName username",
		},
		{
			path: "updatedBy",
			select: "fullName username",
		},
	]);

	return product;
};