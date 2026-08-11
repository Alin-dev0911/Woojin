import Joi from "joi";

export const createContactSchema = Joi.object({
	fullName: Joi.string()
		.trim()
		.min(2)
		.max(120)
		.required(),

	company: Joi.string()
		.trim()
		.allow("")
		.max(150),

	email: Joi.string()
		.trim()
		.lowercase()
		.email()
		.required(),

	phone: Joi.string()
		.trim()
		.allow("")
		.max(30),

	country: Joi.string()
		.trim()
		.allow("")
		.max(100),

	subject: Joi.string()
		.trim()
		.min(2)
		.max(200)
		.required(),

	message: Joi.string()
		.trim()
		.min(10)
		.max(5000)
		.required(),
});

export const updateContactSchema = Joi.object({
	status: Joi.string().valid(
		"NEW",
		"IN_PROGRESS",
		"DONE",
	),

	assignedTo: Joi.string()
		.length(24)
		.hex()
		.allow(null),

	internalNote: Joi.string()
		.trim()
		.allow("")
		.max(3000),
}).min(1);