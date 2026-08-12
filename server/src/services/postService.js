import Post from "../models/Post.js";
import ApiError from "../utils/ApiError.js";

import {
	deleteCloudinaryImage,
	uploadImageBuffer,
} from "./uploadService.js";

export const getPostList = async ({ page = 1, limit = 10, search, status, category, businessArea, featured }) => {
	const filter = {};

	if (search) {
		filter.$text = {
			$search: search,
		};
	}

	if (status) {
		filter.status = status;
	}

	if (category) {
		filter.category = category.toUpperCase();
	}

	if (businessArea) {
		filter.businessArea = businessArea.toUpperCase();
	}

	if (featured !== undefined) {
		filter.featured = String(featured) === "true";
	}

	const skip = (Number(page) - 1) * Number(limit);

	const [posts, totalItems] = await Promise.all([
		Post.find(filter)
			.populate("createdBy", "fullName username")
			.populate("updatedBy", "fullName username")
			.sort({
				createdAt: -1,
			})
			.skip(skip)
			.limit(Number(limit)),

		Post.countDocuments(filter),
	]);

	return {
		posts,
		pagination: {
			page: Number(page),
			limit: Number(limit),
			totalItems,
			totalPages: Math.ceil(totalItems / Number(limit)),
		},
	};
};

export const getPostById = async (id) => {
	const post = await Post.findById(id)
		.populate(
			"createdBy",
			"fullName username",
		)
		.populate(
			"updatedBy",
			"fullName username",
		);

	if (!post) {
		const error = new Error(
			"Post not found.",
		);
		error.statusCode = 404;
		throw error;
	}

	return post;
};

export const getPublicPostBySlug = async (slug) => {
	const post = await Post.findOneAndUpdate(
		{
			slug,
			status: "PUBLISHED",
		},
		{
			$inc: {
				views: 1,
			},
		},
		{
			new: true,
		},
	).populate("createdBy", "fullName username");

	if (!post) {
		const error = new Error("Post not found.");
		error.statusCode = 404;
		throw error;
	}

	return post;
};

export const getPublicPostList = async ({ page = 1, limit = 10, search, category, businessArea, featured }) => {
	const filter = {
		status: "PUBLISHED",
	};

	if (search) {
		filter.$text = {
			$search: search,
		};
	}

	if (category) {
		filter.category = category.toUpperCase();
	}

	if (businessArea) {
		filter.businessArea = businessArea.toUpperCase();
	}

	if (featured !== undefined) {
		filter.featured = String(featured) === "true";
	}

	const skip = (Number(page) - 1) * Number(limit);

	const [posts, totalItems] = await Promise.all([
		Post.find(filter)
			.select("-content")
			.sort({
				publishedAt: -1,
				createdAt: -1,
			})
			.skip(skip)
			.limit(Number(limit)),

		Post.countDocuments(filter),
	]);

	return {
		posts,
		pagination: {
			page: Number(page),
			limit: Number(limit),
			totalItems,
			totalPages: Math.ceil(totalItems / Number(limit)),
		},
	};
};

export const createPost = async ({
	payload,
	userId,
}) => {
	const existed = await Post.findOne({
		slug: payload.slug,
	});

	if (existed) {
		const error = new Error(
			"Post already exists.",
		);
		error.statusCode = 409;
		throw error;
	}

	const post = await Post.create({
		...payload,
		createdBy: userId,
		publishedAt:
			payload.status === "PUBLISHED"
				? new Date()
				: null,
	});

	return post;
};

export const updatePost = async ({
	id,
	payload,
	userId,
}) => {
	const post = await Post.findById(id);

	if (!post) {
		const error = new Error(
			"Post not found.",
		);
		error.statusCode = 404;
		throw error;
	}

	if (
		payload.slug &&
		payload.slug !== post.slug
	) {
		const existed = await Post.findOne({
			slug: payload.slug,
			_id: {
				$ne: id,
			},
		});

		if (existed) {
			const error = new Error(
				"Post already exists.",
			);
			error.statusCode = 409;
			throw error;
		}
	}

	const wasPublished =
		post.status === "PUBLISHED";

	Object.assign(post, payload);

	if (
		payload.status === "PUBLISHED" &&
		!wasPublished
	) {
		post.publishedAt = new Date();
	}

	if (
		payload.status &&
		payload.status !== "PUBLISHED"
	) {
		post.publishedAt = null;
	}

	post.updatedBy = userId;

	await post.save();

	return post;
};

export const deletePost = async (id) => {
	const post = await Post.findById(id);

	if (!post) {
		const error = new Error(
			"Post not found.",
		);
		error.statusCode = 404;
		throw error;
	}

	await post.deleteOne();

	return post;
};
export const updatePostThumbnailService = async ({
	postId,
	file,
	alt = "",
	updatedBy,
}) => {
	const post = await Post.findById(postId);

	if (!post) {
		throw new ApiError(
			404,
			"Post not found.",
		);
	}

	if (!file) {
		throw new ApiError(
			400,
			"Thumbnail image is required.",
		);
	}

	const uploadedImage =
		await uploadImageBuffer({
			buffer: file.buffer,
			folder:
				"woojin/posts/thumbnails",
		});

	const oldPublicId =
		post.thumbnail?.publicId;

	post.thumbnail = {
		url: uploadedImage.url,
		publicId:
			uploadedImage.publicId,
		alt: alt || post.title,
	};

	post.updatedBy = updatedBy;

	await post.save();

	if (oldPublicId) {
		try {
			await deleteCloudinaryImage(
				oldPublicId,
			);
		} catch (error) {
			console.error(
				"Failed to delete old post thumbnail:",
				error,
			);
		}
	}

	await post.populate([
		{
			path: "createdBy",
			select: "fullName username",
		},
		{
			path: "updatedBy",
			select: "fullName username",
		},
	]);

	return post;
};
