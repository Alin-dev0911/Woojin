import Joi from "joi";

const imageSchema = Joi.object({
	url: Joi.string().allow(""),
	publicId: Joi.string().allow(""),
	alt: Joi.string().allow(""),
});

export const createCategorySchema = Joi.object({
	name: Joi.string()
		.trim()
		.min(2)
		.max(150)
		.required(),

	slug: Joi.string()
		.trim()
		.lowercase()
		.pattern(/^[a-z0-9-]+$/)
		.required(),

	type: Joi.string()
		.valid("BEAUTY", "MEDICAL", "TRADE")
		.required(),

	description: Joi.string()
		.allow("")
		.max(1000),

	image: imageSchema.default({
		url: "",
		publicId: "",
		alt: "",
	}),

	displayOrder: Joi.number()
		.integer()
		.min(0)
		.default(0),

	isActive: Joi.boolean().default(true),
});

export const updateCategorySchema = Joi.object({
	name: Joi.string()
		.trim()
		.min(2)
		.max(150),

	slug: Joi.string()
		.trim()
		.lowercase()
		.pattern(/^[a-z0-9-]+$/),

	type: Joi.string()
		.valid("BEAUTY", "MEDICAL", "TRADE"),

	description: Joi.string()
		.allow("")
		.max(1000),

	image: imageSchema,

	displayOrder: Joi.number()
		.integer()
		.min(0),

	isActive: Joi.boolean(),
}).min(1);