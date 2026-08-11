import crypto from "crypto";
import jwt from "jsonwebtoken";

import RefreshToken from "../models/RefreshToken.js";

const parseDurationToMilliseconds = (duration) => {
	const durationPattern = /^(\d+)(s|m|h|d)$/;
	const match = String(duration).match(durationPattern);

	if (!match) {
		throw new Error(
			"Invalid token duration format. Use values such as 15m, 1h, or 7d.",
		);
	}

	const value = Number(match[1]);
	const unit = match[2];

	const multipliers = {
		s: 1000,
		m: 60 * 1000,
		h: 60 * 60 * 1000,
		d: 24 * 60 * 60 * 1000,
	};

	return value * multipliers[unit];
};

export const hashToken = (token) => {
	return crypto
		.createHash("sha256")
		.update(token)
		.digest("hex");
};

export const generateAccessToken = (user) => {
	return jwt.sign(
		{
			userId: user._id.toString(),
			role: user.role,
		},
		process.env.JWT_ACCESS_SECRET,
		{
			expiresIn: process.env.JWT_ACCESS_EXPIRES_IN || "15m",
		},
	);
};

export const generateRefreshToken = (user) => {
	return jwt.sign(
		{
			userId: user._id.toString(),
			type: "refresh",
		},
		process.env.JWT_REFRESH_SECRET,
		{
			expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || "7d",
		},
	);
};

export const verifyRefreshToken = (token) => {
	return jwt.verify(token, process.env.JWT_REFRESH_SECRET);
};

export const saveRefreshToken = async ({
	user,
	refreshToken,
	ipAddress,
	userAgent,
}) => {
	const tokenHash = hashToken(refreshToken);

	const refreshTokenLifetime = parseDurationToMilliseconds(
		process.env.JWT_REFRESH_EXPIRES_IN || "7d",
	);

	const tokenDocument = await RefreshToken.create({
		user: user._id,
		tokenHash,
		expiresAt: new Date(Date.now() + refreshTokenLifetime),
		createdByIp: ipAddress,
		userAgent,
	});

	return tokenDocument;
};

export const revokeRefreshToken = async ({
	refreshToken,
	ipAddress,
	replacedByToken = "",
}) => {
	const tokenHash = hashToken(refreshToken);

	const tokenDocument = await RefreshToken.findOne({
		tokenHash,
	});

	if (!tokenDocument || tokenDocument.isRevoked()) {
		return null;
	}

	tokenDocument.revokedAt = new Date();
	tokenDocument.revokedByIp = ipAddress;

	if (replacedByToken) {
		tokenDocument.replacedByTokenHash =
			hashToken(replacedByToken);
	}

	await tokenDocument.save();

	return tokenDocument;
};

export const revokeAllUserRefreshTokens = async (
	userId,
	ipAddress = "",
) => {
	await RefreshToken.updateMany(
		{
			user: userId,
			revokedAt: null,
		},
		{
			$set: {
				revokedAt: new Date(),
				revokedByIp: ipAddress,
			},
		},
	);
};