import Joi from "joi";

export const createPostSchema = Joi.object({
	title: Joi.string().trim().min(2).max(250).required(),

	slug: Joi.string().trim().lowercase().min(2).max(250).required(),

	excerpt: Joi.string().allow("").max(1000),

	content: Joi.string().allow("").required(),

	category: Joi.string().trim().max(100).default("NEWS"),
	businessArea: Joi.string().valid("GENERAL", "BEAUTY", "MEDICAL", "TRADE").default("GENERAL"),

	tags: Joi.array().items(Joi.string().trim().max(100)).default([]),

	status: Joi.string().valid("DRAFT", "PUBLISHED", "HIDDEN").default("DRAFT"),

	featured: Joi.boolean().default(false),

	seoTitle: Joi.string().allow("").max(250),

	seoDescription: Joi.string().allow("").max(500),
});

export const updatePostSchema = Joi.object({
	title: Joi.string().trim().min(2).max(250),

	slug: Joi.string().trim().lowercase().min(2).max(250),

	excerpt: Joi.string().allow("").max(1000),

	content: Joi.string().allow(""),

	category: Joi.string().trim().max(100),
	businessArea: Joi.string().valid("GENERAL", "BEAUTY", "MEDICAL", "TRADE"),
	tags: Joi.array().items(Joi.string().trim().max(100)),

	status: Joi.string().valid("DRAFT", "PUBLISHED", "HIDDEN"),

	featured: Joi.boolean(),

	seoTitle: Joi.string().allow("").max(250),

	seoDescription: Joi.string().allow("").max(500),
}).min(1);
