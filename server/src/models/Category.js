import mongoose from "mongoose";

const imageSchema = new mongoose.Schema(
	{
		url: {
			type: String,
			default: "",
		},

		publicId: {
			type: String,
			default: "",
		},

		alt: {
			type: String,
			default: "",
		},
	},
	{
		_id: false,
	},
);

const categorySchema = new mongoose.Schema(
	{
		name: {
			type: String,
			required: true,
			trim: true,
			maxlength: 150,
		},

		slug: {
			type: String,
			required: true,
			trim: true,
			lowercase: true,
			unique: true,
		},

		type: {
			type: String,
			enum: [
				"BEAUTY",
				"MEDICAL",
				"TRADE",
			],
			required: true,
		},

		description: {
			type: String,
			default: "",
		},

		image: {
			type: imageSchema,
			default: () => ({}),
		},

		displayOrder: {
			type: Number,
			default: 0,
		},

		isActive: {
			type: Boolean,
			default: true,
		},

		createdBy: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "User",
			required: true,
		},

		updatedBy: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "User",
			default: null,
		},

		isDeleted: {
			type: Boolean,
			default: false,
		},

		deletedAt: {
			type: Date,
			default: null,
		},

		deletedBy: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "User",
			default: null,
		},
	},
	{
		timestamps: true,
		versionKey: false,
	},
);
categorySchema.methods.toSafeObject = function () {
	const serializeUser = (user) => {
		if (!user) {
			return null;
		}

		if (
			typeof user === "object" &&
			user.username
		) {
			return {
				id: user._id,
				fullName: user.fullName,
				username: user.username,
			};
		}

		return user;
	};

	return {
		id: this._id,
		name: this.name,
		slug: this.slug,
		type: this.type,
		description: this.description,
		image: this.image,
		displayOrder: this.displayOrder,
		isActive: this.isActive,
		createdBy: serializeUser(
			this.createdBy,
		),
		updatedBy: serializeUser(
			this.updatedBy,
		),
		createdAt: this.createdAt,
		updatedAt: this.updatedAt,
	};
};
const Category = mongoose.model(
	"Category",
	categorySchema,
);

export default Category;