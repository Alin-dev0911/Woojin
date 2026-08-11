import Category from "../models/Category.js";
import ApiError from "../utils/ApiError.js";

export const createCategory = async ({
	payload,
	createdBy,
}) => {
	const duplicatedCategory =
		await Category.findOne({
			$or: [
				{ slug: payload.slug },
				{ name: payload.name },
			],
			isDeleted: false,
		});

	if (duplicatedCategory) {
		throw new ApiError(
			409,
			"Category already exists.",
		);
	}

	const category =
		await Category.create({
			...payload,
			createdBy,
		});

	return category;
};

export const getCategoryList = async ({
	page = 1,
	limit = 10,
	search = "",
	type = "",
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
			{ description: searchPattern },
		];
	}

	if (
		type &&
		["BEAUTY", "MEDICAL", "TRADE"].includes(type)
	) {
		query.type = type;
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

	const [categories, totalItems] =
		await Promise.all([
			Category.find(query)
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

			Category.countDocuments(query),
		]);

	return {
		categories,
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
export const getCategoryById = async (categoryId) => {
	const category = await Category.findOne({
		_id: categoryId,
		isDeleted: false,
	});

	if (!category) {
		throw new ApiError(404, "Category not found.");
	}

	return category;
};
export const updateCategory = async ({
	categoryId,
	payload,
	updatedBy,
}) => {
	const category = await Category.findOne({
		_id: categoryId,
		isDeleted: false,
	});

	if (!category) {
		throw new ApiError(
			404,
			"Category not found.",
		);
	}

	if (
		payload.slug &&
		payload.slug !== category.slug
	) {
		const duplicatedSlug =
			await Category.findOne({
				slug: payload.slug,
				isDeleted: false,
				_id: {
					$ne: categoryId,
				},
			});

		if (duplicatedSlug) {
			throw new ApiError(
				409,
				"Category slug already exists.",
			);
		}
	}

	Object.assign(category, payload);

	category.updatedBy = updatedBy;

	await category.save();

	return category;
};
export const deleteCategory = async ({
	categoryId,
	deletedBy,
}) => {
	const category = await Category.findOne({
		_id: categoryId,
		isDeleted: false,
	});

	if (!category) {
		throw new ApiError(
			404,
			"Category not found.",
		);
	}

	category.isDeleted = true;
	category.deletedAt = new Date();
	category.deletedBy = deletedBy;
	category.isActive = false;

	await category.save();

	return category;
};