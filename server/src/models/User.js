import mongoose from "mongoose";
import bcrypt from "bcrypt";

import {
	DEFAULT_PERMISSIONS,
	SUPER_ADMIN_PERMISSIONS,
} from "../utils/permissions.js";

const permissionActionSchema = new mongoose.Schema(
	{
		view: {
			type: Boolean,
			default: false,
		},
		create: {
			type: Boolean,
			default: false,
		},
		update: {
			type: Boolean,
			default: false,
		},
		delete: {
			type: Boolean,
			default: false,
		},
	},
	{
		_id: false,
	},
);

const simplePermissionSchema = new mongoose.Schema(
	{
		view: {
			type: Boolean,
			default: false,
		},
		update: {
			type: Boolean,
			default: false,
		},
	},
	{
		_id: false,
	},
);

const userSchema = new mongoose.Schema(
	{
		fullName: {
			type: String,
			required: [true, "Full name is required."],
			trim: true,
			minlength: [2, "Full name must be at least 2 characters long."],
			maxlength: [100, "Full name must not exceed 100 characters."],
		},

		username: {
			type: String,
			required: [true, "Username is required."],
			trim: true,
			lowercase: true,
			unique: true,
			minlength: [4, "Username must be at least 4 characters long."],
			maxlength: [30, "Username must not exceed 30 characters."],
			match: [
				/^[a-z0-9._]+$/,
				"Username may only contain lowercase letters, numbers, periods, and underscores.",
			],
		},

		email: {
			type: String,
			required: [true, "Email is required."],
			trim: true,
			lowercase: true,
			unique: true,
			match: [
				/^[^\s@]+@[^\s@]+\.[^\s@]+$/,
				"Email address is invalid.",
			],
		},

		password: {
			type: String,
			required: [true, "Password is required."],
			minlength: [8, "Password must be at least 8 characters long."],
			select: false,
		},

		role: {
			type: String,
			enum: ["SUPER_ADMIN", "STAFF"],
			default: "STAFF",
		},

		permissions: {
			products: {
				type: permissionActionSchema,
				default: () => DEFAULT_PERMISSIONS.products,
			},
			categories: {
				type: permissionActionSchema,
				default: () => DEFAULT_PERMISSIONS.categories,
			},
			posts: {
				type: permissionActionSchema,
				default: () => DEFAULT_PERMISSIONS.posts,
			},
			feedbacks: {
				type: permissionActionSchema,
				default: () => DEFAULT_PERMISSIONS.feedbacks,
			},
			home: {
				type: simplePermissionSchema,
				default: () => DEFAULT_PERMISSIONS.home,
			},
			about: {
				type: simplePermissionSchema,
				default: () => DEFAULT_PERMISSIONS.about,
			},
			contacts: {
				type: permissionActionSchema,
				default: () => DEFAULT_PERMISSIONS.contacts,
			},
			users: {
				type: permissionActionSchema,
				default: () => DEFAULT_PERMISSIONS.users,
			},
			analytics: {
				view: {
					type: Boolean,
					default: false,
				},
			},
		},

		avatar: {
			url: {
				type: String,
				default: "",
			},
			publicId: {
				type: String,
				default: "",
			},
		},

		phone: {
			type: String,
			trim: true,
			default: "",
		},

		position: {
			type: String,
			trim: true,
			default: "",
		},

		department: {
			type: String,
			trim: true,
			default: "",
		},

		isActive: {
			type: Boolean,
			default: true,
		},

		isLocked: {
			type: Boolean,
			default: false,
		},

		lockReason: {
			type: String,
			default: "",
		},

		failedLoginAttempts: {
			type: Number,
			default: 0,
		},

		loginLockedUntil: {
			type: Date,
			default: null,
		},

		mustChangePassword: {
			type: Boolean,
			default: false,
		},

		passwordChangedAt: {
			type: Date,
			default: null,
		},

		lastLoginAt: {
			type: Date,
			default: null,
		},

		lastLoginIp: {
			type: String,
			default: "",
		},

		createdBy: {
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

userSchema.pre("save", async function () {
	if (!this.isModified("password")) {
		return;
	}

	const saltRounds = 12;

	this.password = await bcrypt.hash(this.password, saltRounds);
	this.passwordChangedAt = new Date();
});

userSchema.methods.comparePassword = async function (plainPassword) {
	return bcrypt.compare(plainPassword, this.password);
};

userSchema.methods.isTemporarilyLocked = function () {
	if (!this.loginLockedUntil) {
		return false;
	}

	return this.loginLockedUntil.getTime() > Date.now();
};

userSchema.methods.toSafeObject = function () {
	return {
		id: this._id,
		fullName: this.fullName,
		username: this.username,
		email: this.email,
		role: this.role,
		permissions: this.permissions,
		avatar: this.avatar,
		phone: this.phone,
		position: this.position,
		department: this.department,
		isActive: this.isActive,
		isLocked: this.isLocked,
		mustChangePassword: this.mustChangePassword,
		lastLoginAt: this.lastLoginAt,
		createdAt: this.createdAt,
		updatedAt: this.updatedAt,
	};
};

userSchema.statics.createSuperAdminData = function (data) {
	return {
		...data,
		role: "SUPER_ADMIN",
		permissions: SUPER_ADMIN_PERMISSIONS,
		isActive: true,
		isLocked: false,
		mustChangePassword: false,
	};
};

const User = mongoose.model("User", userSchema);

export default User;