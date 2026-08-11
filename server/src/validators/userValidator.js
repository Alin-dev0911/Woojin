import Joi from "joi";

export const createUserSchema = Joi.object({
	fullName: Joi.string().min(2).max(100).required(),

	username: Joi.string().min(4).max(30).required(),

	email: Joi.string().email().required(),

	password: Joi.string().min(8).required(),

	phone: Joi.string().allow(""),

	position: Joi.string().allow(""),

	department: Joi.string().allow(""),

	permissions: Joi.object().required(),
});