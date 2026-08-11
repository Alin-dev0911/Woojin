import Joi from "joi";

export const loginSchema = Joi.object({
	username: Joi.string().required(),

	password: Joi.string().required(),
});

export const changePasswordSchema = Joi.object({
	currentPassword: Joi.string().required(),

	newPassword: Joi.string().min(8).required(),

	confirmPassword: Joi.string()
		.valid(Joi.ref("newPassword"))
		.required()
		.messages({
			"any.only":
				"Confirm password does not match the new password.",
		}),
});
export const forgotPasswordSchema = Joi.object({
	account: Joi.string().trim().required().messages({
		"string.empty": "Username or email is required.",
		"any.required": "Username or email is required.",
	}),
});

export const resetPasswordSchema = Joi.object({
	token: Joi.string().required(),

	newPassword: Joi.string().min(8).required(),

	confirmPassword: Joi.string()
		.valid(Joi.ref("newPassword"))
		.required()
		.messages({
			"any.only":
				"Confirm password does not match the new password.",
		}),
});