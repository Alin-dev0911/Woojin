import Joi from "joi";

const imageSchema = Joi.object({
	url: Joi.string()
		.uri()
		.required(),

	publicId: Joi.string()
		.trim()
		.required(),

	alt: Joi.string()
		.trim()
		.allow("")
		.max(200)
		.default(""),
});

const optionalImageSchema = Joi.object({
	url: Joi.string()
		.uri()
		.allow(""),

	publicId: Joi.string()
		.trim()
		.allow(""),

	alt: Joi.string()
		.trim()
		.allow("")
		.max(200)
		.default(""),
});
const specificationSchema = Joi.object({
	title: Joi.string().trim().required(),
	value: Joi.string().trim().required(),
});

export const createProductSchema = Joi.object({
	name: Joi.string()
		.trim()
		.max(200)
		.required(),

	slug: Joi.string()
		.trim()
		.lowercase()
		.pattern(/^[a-z0-9-]+$/)
		.required(),

	category: Joi.string()
		.length(24)
		.hex()
		.required(),

	type: Joi.string()
		.valid(
			"BEAUTY",
			"MEDICAL",
			"TRADE",
		)
		.required(),

	shortDescription: Joi.string()
		.allow("")
		.default(""),

	description: Joi.string()
		.allow("")
		.default(""),

	images: Joi.array()
		.items(imageSchema)
		.max(10)
		.default([]),

	specifications: Joi.array()
		.items(specificationSchema)
		.default([]),

	displayOrder: Joi.number()
		.integer()
		.min(0)
		.default(0),
	thumbnail: optionalImageSchema.default({
	url: "",
	publicId: "",
	alt: "",
}),
	featured: Joi.boolean().default(false),

	isActive: Joi.boolean().default(true),
});

export const updateProductSchema = Joi.object({
	name: Joi.string().trim().max(200),

	slug: Joi.string()
		.trim()
		.lowercase()
		.pattern(/^[a-z0-9-]+$/),

	category: Joi.string().length(24).hex(),

	type: Joi.string().valid(
		"BEAUTY",
		"MEDICAL",
		"TRADE",
	),

	shortDescription: Joi.string().allow(""),

	description: Joi.string().allow(""),

	images: Joi.array()
		.items(imageSchema)
		.max(10),

	specifications: Joi.array().items(
		Joi.object({
			title: Joi.string().trim().required(),
			value: Joi.string().trim().required(),
		}),
	),

	displayOrder: Joi.number()
		.integer()
		.min(0),

	featured: Joi.boolean(),
	thumbnail: optionalImageSchema,
	isActive: Joi.boolean(),
}).min(1);

export const removeProductImageSchema =
	Joi.object({
		publicId: Joi.string()
			.trim()
			.required(),
	});