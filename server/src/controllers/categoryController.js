import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";

import {
	createCategory as createCategoryService,
	getCategoryList as getCategoryListService,
	getCategoryById,
	deleteCategory as deleteCategoryService,

} from "../services/categoryService.js";
import {
    updateCategory as updateCategoryService,
} from "../services/categoryService.js";

export const createCategory = asyncHandler(
	async (req, res) => {
		const category =
			await createCategoryService({
				payload: req.body,
				createdBy: req.user.userId,
			});

		return res.status(201).json(
			new ApiResponse(
				true,
				"Category created successfully.",
				{
					category: category.toSafeObject(),
				},
			),
		);
	},
);

export const getCategoryList = asyncHandler(
	async (req, res) => {
		const result =
			await getCategoryListService(
				req.query,
			);

		return res.status(200).json(
			new ApiResponse(
				true,
				"Categories retrieved successfully.",
				{
					categories:
						result.categories.map(
							(item) =>
								item.toSafeObject(),
						),
					pagination:
						result.pagination,
				},
			),
		);
	},
);
export const getCategoryDetail = asyncHandler(
	async (req, res) => {
		const category =
			await getCategoryById(
				req.params.id,
			);

		return res.json(
			new ApiResponse(
				true,
				"Category retrieved successfully.",
				{
					category: category.toSafeObject(),
				},
			),
		);
	},
);
export const updateCategory = asyncHandler(
	async (req, res) => {
		const category = await updateCategoryService({
			categoryId: req.params.id,
			payload: req.body,
			updatedBy: req.user.userId,
		});

		return res.status(200).json(
			new ApiResponse(
				true,
				"Category updated successfully.",
				{
					category: category.toSafeObject(),
				},
			),
		);
	},
);
export const deleteCategory = asyncHandler(
	async (req, res) => {
		await deleteCategoryService({
			categoryId: req.params.id,
			deletedBy: req.user.userId,
		});

		return res.status(200).json(
			new ApiResponse(
				true,
				"Category deleted successfully.",
			),
		);
	},
);