import Category from "../models/Category.js";
import Product from "../models/Product.js";
import User from "../models/User.js";

export const getDashboardSummary = async () => {
	const [
		totalProducts,
		totalCategories,
		totalStaff,
		activeProducts,
		featuredProducts,
		productsByType,
		latestProducts,
	] = await Promise.all([
		Product.countDocuments({
			isDeleted: false,
		}),

		Category.countDocuments({
			isDeleted: false,
		}),

		User.countDocuments({
			role: "STAFF",
			isDeleted: false,
		}),

		Product.countDocuments({
			isDeleted: false,
			isActive: true,
		}),

		Product.countDocuments({
			isDeleted: false,
			featured: true,
		}),

		Product.aggregate([
			{
				$match: {
					isDeleted: false,
				},
			},
			{
				$group: {
					_id: "$type",
					count: {
						$sum: 1,
					},
				},
			},
			{
				$sort: {
					count: -1,
				},
			},
		]),

		Product.find({
			isDeleted: false,
		})
			.populate(
				"category",
				"name slug type",
			)
			.populate(
				"createdBy",
				"fullName username",
			)
			.sort({
				createdAt: -1,
			})
			.limit(5),
	]);

	const typeStatistics = {
		BEAUTY: 0,
		MEDICAL: 0,
		TRADE: 0,
	};

	productsByType.forEach((item) => {
		typeStatistics[item._id] =
			item.count;
	});

	return {
		statistics: {
			totalProducts,
			totalCategories,
			totalStaff,
			activeProducts,
			inactiveProducts:
				totalProducts - activeProducts,
			featuredProducts,
			productsByType: typeStatistics,
		},

		latestProducts,
	};
};
const getStartOfYear = (year) => {
	return new Date(`${year}-01-01T00:00:00.000Z`);
};

const getStartOfNextYear = (year) => {
	return new Date(`${year + 1}-01-01T00:00:00.000Z`);
};

export const getDashboardAnalytics = async ({
	year = new Date().getUTCFullYear(),
}) => {
	const parsedYear = Number(year);

	const startDate = getStartOfYear(parsedYear);
	const endDate = getStartOfNextYear(parsedYear);

	const [
		productsByMonthResult,
		productsByCategoryResult,
		productsByTypeResult,
		staffByDepartmentResult,
	] = await Promise.all([
		Product.aggregate([
			{
				$match: {
					isDeleted: false,
					createdAt: {
						$gte: startDate,
						$lt: endDate,
					},
				},
			},
			{
				$group: {
					_id: {
						$month: "$createdAt",
					},
					count: {
						$sum: 1,
					},
				},
			},
			{
				$sort: {
					_id: 1,
				},
			},
		]),

		Product.aggregate([
			{
				$match: {
					isDeleted: false,
				},
			},
			{
				$group: {
					_id: "$category",
					count: {
						$sum: 1,
					},
				},
			},
			{
				$lookup: {
					from: "categories",
					localField: "_id",
					foreignField: "_id",
					as: "category",
				},
			},
			{
				$unwind: "$category",
			},
			{
				$project: {
					_id: 0,
					categoryId: "$category._id",
					name: "$category.name",
					slug: "$category.slug",
					type: "$category.type",
					count: 1,
				},
			},
			{
				$sort: {
					count: -1,
				},
			},
		]),

		Product.aggregate([
			{
				$match: {
					isDeleted: false,
				},
			},
			{
				$group: {
					_id: "$type",
					count: {
						$sum: 1,
					},
				},
			},
			{
				$project: {
					_id: 0,
					type: "$_id",
					count: 1,
				},
			},
			{
				$sort: {
					count: -1,
				},
			},
		]),

		User.aggregate([
			{
				$match: {
					role: "STAFF",
					isDeleted: false,
				},
			},
			{
				$group: {
					_id: {
						$cond: [
							{
								$eq: ["$department", ""],
							},
							"UNASSIGNED",
							"$department",
						],
					},
					count: {
						$sum: 1,
					},
				},
			},
			{
				$project: {
					_id: 0,
					department: "$_id",
					count: 1,
				},
			},
			{
				$sort: {
					count: -1,
				},
			},
		]),
	]);

	const productsByMonth = Array.from(
		{ length: 12 },
		(_, index) => ({
			month: index + 1,
			count: 0,
		}),
	);

	productsByMonthResult.forEach((item) => {
		productsByMonth[item._id - 1].count =
			item.count;
	});

	return {
		year: parsedYear,
		productsByMonth,
		productsByCategory:
			productsByCategoryResult,
		productsByType:
			productsByTypeResult,
		staffByDepartment:
			staffByDepartmentResult,
	};
};