import mongoose from "mongoose";

const contactSchema = new mongoose.Schema(
	{
		fullName: {
			type: String,
			required: true,
			trim: true,
			maxlength: 120,
		},

		company: {
			type: String,
			trim: true,
			default: "",
			maxlength: 150,
		},

		email: {
			type: String,
			required: true,
			trim: true,
			lowercase: true,
		},

		phone: {
			type: String,
			trim: true,
			default: "",
			maxlength: 30,
		},

		country: {
			type: String,
			trim: true,
			default: "",
			maxlength: 100,
		},

		service: {
			type: String,
			enum: ["BEAUTY", "MEDICAL", "TRADE", "OTHER"],
			required: true,
			index: true,
		},

		message: {
			type: String,
			required: true,
			trim: true,
			maxlength: 5000,
		},

		status: {
			type: String,
			enum: ["NEW", "IN_PROGRESS", "DONE"],
			default: "NEW",
			index: true,
		},

		assignedTo: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "User",
			default: null,
		},

		internalNote: {
			type: String,
			trim: true,
			default: "",
			maxlength: 3000,
		},

		isDeleted: {
			type: Boolean,
			default: false,
			index: true,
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

contactSchema.methods.toSafeObject = function () {
	return {
		id: this._id,

		fullName: this.fullName,
		company: this.company,
		email: this.email,
		phone: this.phone,
		country: this.country,
		service: this.service,
		message: this.message,

		status: this.status,
		assignedTo: this.assignedTo,
		internalNote: this.internalNote,

		createdAt: this.createdAt,
		updatedAt: this.updatedAt,
	};
};

export default mongoose.model("Contact", contactSchema);
