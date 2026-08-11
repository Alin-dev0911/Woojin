import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";

import {
	createPost as createPostService,
	deletePost as deletePostService,
	getPostById,
	getPostList as getPostListService,
	getPublicPostBySlug,
	getPublicPostList as getPublicPostListService,
	updatePost as updatePostService,
    updatePostThumbnailService,
} from "../services/postService.js";
import {
	createActivityLog,
} from "../services/activityLogService.js";
import cloudinary from "../config/cloudinary.js";

export const getPostList = asyncHandler(
	async (req, res) => {
		const result =
			await getPostListService(
				req.query,
			);

		return res.status(200).json(
			new ApiResponse(
				true,
				"Posts retrieved successfully.",
				{
					posts: result.posts.map(
						(post) =>
							post.toSafeObject(),
					),
					pagination:
						result.pagination,
				},
			),
		);
	},
);

export const getPostDetail = asyncHandler(
	async (req, res) => {
		const post = await getPostById(
			req.params.id,
		);

		return res.status(200).json(
			new ApiResponse(
				true,
				"Post retrieved successfully.",
				{
					post:
						post.toSafeObject(),
				},
			),
		);
	},
);

export const getPublicPosts = asyncHandler(
	async (req, res) => {
		const result =
			await getPublicPostListService(
				req.query,
			);

		return res.status(200).json(
			new ApiResponse(
				true,
				"Posts retrieved successfully.",
				{
					posts: result.posts.map(
						(post) =>
							post.toSafeObject(),
					),
					pagination:
						result.pagination,
				},
			),
		);
	},
);

export const getPublicPostDetail = asyncHandler(
	async (req, res) => {
		const post =
			await getPublicPostBySlug(
				req.params.slug,
			);

		return res.status(200).json(
			new ApiResponse(
				true,
				"Post retrieved successfully.",
				{
					post:
						post.toSafeObject(),
				},
			),
		);
	},
);

export const createPost = asyncHandler(
	async (req, res) => {
		const post =
			await createPostService({
				payload: req.body,
				userId: req.user.userId,
			});

		return res.status(201).json(
			new ApiResponse(
				true,
				"Post created successfully.",
				{
					post:
						post.toSafeObject(),
				},
			),
		);
	},
);

export const updatePost = asyncHandler(
	async (req, res) => {
		const post =
			await updatePostService({
				id: req.params.id,
				payload: req.body,
				userId: req.user.userId,
			});

		return res.status(200).json(
			new ApiResponse(
				true,
				"Post updated successfully.",
				{
					post:
						post.toSafeObject(),
				},
			),
		);
	},
);

export const deletePost = asyncHandler(
	async (req, res) => {
		const post =
			await deletePostService(
				req.params.id,
			);

		if (post.thumbnail?.publicId) {
			await cloudinary.uploader.destroy(
				post.thumbnail.publicId,
			);
		}

		return res.status(200).json(
			new ApiResponse(
				true,
				"Post deleted successfully.",
			),
		);
	},
);

export const updatePostThumbnail = asyncHandler(
	async (req, res) => {
		const post =
			await updatePostThumbnailService({
				postId: req.params.id,
				file: req.file,
				alt: req.body.alt || "",
				updatedBy:
					req.user.userId,
			});

		await createActivityLog({
			user: req.user.userId,
			module: "POST",
			action: "UPDATE_THUMBNAIL",
			targetId: post._id,
			description: `Updated thumbnail for post "${post.title}".`,
			ipAddress: req.ip,
		});

		return res.status(200).json(
			new ApiResponse(
				true,
				"Post thumbnail updated successfully.",
				{
					post:
						post.toSafeObject(),
				},
			),
		);
	},
);