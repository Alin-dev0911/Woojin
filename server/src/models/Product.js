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

const specificationSchema = new mongoose.Schema(
	{
		title: {
			type: String,
			required: true,
			trim: true,
		},

		value: {
			type: String,
			required: true,
			trim: true,
		},
	},
	{
		_id: false,
	},
);

const productSchema = new mongoose.Schema(
	{
		name: {
			type: String,
			required: true,
			trim: true,
			maxlength: 200,
		},

		slug: {
			type: String,
			required: true,
			trim: true,
			lowercase: true,
			unique: true,
		},

		category: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "Category",
			required: true,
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

		shortDescription: {
			type: String,
			default: "",
		},

		description: {
			type: String,
			default: "",
		},
		thumbnail: {
			type: imageSchema,
			default: () => ({
				url: "",
				publicId: "",
				alt: "",
			}),
		},
		images: {
			type: [imageSchema],
			default: [],
		},

		specifications: {
			type: [specificationSchema],
			default: [],
		},

		displayOrder: {
			type: Number,
			default: 0,
		},

		featured: {
			type: Boolean,
			default: false,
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
productSchema.methods.toSafeObject =
	function () {
		return {
			id: this._id,

			name: this.name,
			slug: this.slug,

			category: this.category,
			type: this.type,

			shortDescription:
				this.shortDescription,

			description:
				this.description,

			images: this.images,

			specifications:
				this.specifications,

			displayOrder:
				this.displayOrder,

			featured:
				this.featured,

			isActive:
				this.isActive,

			createdBy:
				this.createdBy,

			updatedBy:
				this.updatedBy,

			createdAt:
				this.createdAt,

			updatedAt:
				this.updatedAt,

			thumbnail: 
			this.thumbnail,
		};
	};

const Product = mongoose.model(
	"Product",
	productSchema,
);

export default Product;