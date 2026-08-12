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
	{ _id: false },
);

const postSchema = new mongoose.Schema(
	{
		title: {
			type: String,
			required: true,
			trim: true,
			maxlength: 250,
		},

		slug: {
			type: String,
			required: true,
			trim: true,
			lowercase: true,
			unique: true,
			index: true,
		},

		excerpt: {
			type: String,
			default: "",
			trim: true,
			maxlength: 1000,
		},

		content: {
			type: String,
			required: true,
			default: "",
		},

		thumbnail: {
			type: imageSchema,
			default: () => ({}),
		},

		category: {
			type: String,
			default: "NEWS",
			trim: true,
			uppercase: true,
		},
		businessArea: {
			type: String,
			enum: ["GENERAL", "BEAUTY", "MEDICAL", "TRADE"],
			default: "GENERAL",
			index: true,
		},
		tags: {
			type: [String],
			default: [],
		},

		status: {
			type: String,
			enum: ["DRAFT", "PUBLISHED", "HIDDEN"],
			default: "DRAFT",
			index: true,
		},

		featured: {
			type: Boolean,
			default: false,
			index: true,
		},

		publishedAt: {
			type: Date,
			default: null,
		},

		views: {
			type: Number,
			default: 0,
			min: 0,
		},

		seoTitle: {
			type: String,
			default: "",
			trim: true,
			maxlength: 250,
		},

		seoDescription: {
			type: String,
			default: "",
			trim: true,
			maxlength: 500,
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
	},
	{
		timestamps: true,
		versionKey: false,
	},
);

postSchema.index({
	title: "text",
	excerpt: "text",
	content: "text",
});

postSchema.methods.toSafeObject = function () {
	return {
		id: this._id,
		title: this.title,
		slug: this.slug,
		excerpt: this.excerpt,
		content: this.content,
		thumbnail: this.thumbnail,
		category: this.category,
		businessArea: this.businessArea,
		tags: this.tags,
		status: this.status,
		featured: this.featured,
		publishedAt: this.publishedAt,
		views: this.views,
		seoTitle: this.seoTitle,
		seoDescription: this.seoDescription,
		createdBy: this.createdBy,
		updatedBy: this.updatedBy,
		createdAt: this.createdAt,
		updatedAt: this.updatedAt,
	};
};

export default mongoose.model("Post", postSchema);
