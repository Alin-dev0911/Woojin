const validate = (schema) => {
	return (req, res, next) => {
		const { error } = schema.validate(req.body, {
			abortEarly: false,
		});

		if (!error) {
			return next();
		}

		const errors = {};

		error.details.forEach((item) => {
			errors[item.path[0]] = item.message;
		});

		return res.status(400).json({
			success: false,
			message: "Validation failed.",
			errors,
		});
	};
};

export default validate;