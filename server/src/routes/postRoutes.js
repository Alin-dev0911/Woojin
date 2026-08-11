import express from "express";

import {
	createPost,
	deletePost,
	getPostDetail,
	getPostList,
	getPublicPostDetail,
	getPublicPosts,
	updatePost,
	updatePostThumbnail,
} from "../controllers/postController.js";


import {
	authenticate,
} from "../middlewares/authMiddleware.js";

import {
	requirePermission,
} from "../middlewares/permissionMiddleware.js";

import validate from "../middlewares/validateMiddleware.js";

import {
	createPostSchema,
	updatePostSchema,
} from "../validators/postValidator.js";

import upload from "../middlewares/uploadMiddleware.js";

const router = express.Router();

// PUBLIC
router.get(
	"/public",
	getPublicPosts,
);

router.get(
	"/public/:slug",
	getPublicPostDetail,
);

// ADMIN
router.get(
	"/",
	authenticate,
	requirePermission(
		"posts",
		"view",
	),
	getPostList,
);

router.get(
	"/:id",
	authenticate,
	requirePermission(
		"posts",
		"view",
	),
	getPostDetail,
);

router.post(
	"/",
	authenticate,
	requirePermission(
		"posts",
		"create",
	),
	validate(createPostSchema),
	createPost,
);

router.patch(
	"/:id",
	authenticate,
	requirePermission(
		"posts",
		"update",
	),
	validate(updatePostSchema),
	updatePost,
);

router.patch(
	"/:id/thumbnail",
	authenticate,
	requirePermission(
		"posts",
		"update",
	),
	upload.single("thumbnail"),
	updatePostThumbnail,
);
router.delete(
	"/:id",
	authenticate,
	requirePermission(
		"posts",
		"delete",
	),
	deletePost,
);

export default router;