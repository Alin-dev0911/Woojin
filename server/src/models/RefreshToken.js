import mongoose from "mongoose";

const refreshTokenSchema = new mongoose.Schema(
	{
		user: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "User",
			required: true,
			index: true,
		},

		tokenHash: {
			type: String,
			required: true,
			unique: true,
			index: true,
		},

		expiresAt: {
			type: Date,
			required: true,
		},

		createdByIp: {
			type: String,
			default: "",
		},

		revokedAt: {
			type: Date,
			default: null,
		},

		revokedByIp: {
			type: String,
			default: "",
		},

		replacedByTokenHash: {
			type: String,
			default: "",
		},

		userAgent: {
			type: String,
			default: "",
		},
	},
	{
		timestamps: true,
		versionKey: false,
	},
);

refreshTokenSchema.index(
	{
		expiresAt: 1,
	},
	{
		expireAfterSeconds: 0,
	},
);

refreshTokenSchema.methods.isExpired = function () {
	return this.expiresAt.getTime() <= Date.now();
};

refreshTokenSchema.methods.isRevoked = function () {
	return Boolean(this.revokedAt);
};

refreshTokenSchema.methods.isActive = function () {
	return !this.isRevoked() && !this.isExpired();
};

const RefreshToken = mongoose.model(
	"RefreshToken",
	refreshTokenSchema,
);

export default RefreshToken;