import {
	Boxes,
	Image,
	Package,
	Sparkles,
	UsersRound,
} from "lucide-react";
import { useEffect, useState } from "react";

import {
	getDashboardAnalyticsApi,
	getDashboardSummaryApi,
	getRecentActivityApi,
} from "../../api/dashboardApi.js";

import "./Dashboard.css";

const currentYear = new Date().getFullYear();

export default function Dashboard() {
	const [summary, setSummary] = useState(null);
	const [analytics, setAnalytics] = useState(null);
	const [activities, setActivities] = useState([]);

	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");

	useEffect(() => {
		const loadDashboard = async () => {
			try {
				setLoading(true);
				setError("");

				const [
					summaryResponse,
					analyticsResponse,
					activityResponse,
				] = await Promise.all([
					getDashboardSummaryApi(),
					getDashboardAnalyticsApi(
						currentYear,
					),
					getRecentActivityApi(),
				]);

				setSummary(
					summaryResponse?.data ||
						null,
				);

				setAnalytics(
					analyticsResponse?.data
						?.analytics || null,
				);

				setActivities(
					activityResponse?.data
						?.logs || [],
				);
			} catch (requestError) {
				setError(
					requestError.response?.data
						?.message ||
						"Unable to load dashboard.",
				);
			} finally {
				setLoading(false);
			}
		};

		loadDashboard();
	}, []);

	if (loading) {
		return (
			<section className="dashboard-page">
				<div className="dashboard-loading">
					Loading dashboard...
				</div>
			</section>
		);
	}

	if (error) {
		return (
			<section className="dashboard-page">
				<div className="dashboard-error">
					{error}
				</div>
			</section>
		);
	}

	const statistics =
		summary?.statistics || {};

	const latestProducts =
		summary?.latestProducts || [];

	const productsByMonth =
		analytics?.productsByMonth || [];

	const maxMonthlyCount = Math.max(
		...productsByMonth.map(
			(item) => item.count,
		),
		1,
	);

	const statCards = [
		{
			label: "Products",
			value:
				statistics.totalProducts || 0,
			icon: Package,
		},
		{
			label: "Categories",
			value:
				statistics.totalCategories || 0,
			icon: Boxes,
		},
		{
			label: "Staff",
			value:
				statistics.totalStaff || 0,
			icon: UsersRound,
		},
		{
			label: "Featured",
			value:
				statistics.featuredProducts || 0,
			icon: Sparkles,
		},
	];

	return (
		<section className="dashboard-page">
			<div className="dashboard-heading">
				<div>
					<p className="dashboard-heading__eyebrow">
						Overview
					</p>

					<h1>Dashboard</h1>

					<p className="dashboard-heading__description">
						Monitor WooJin content and
						system activity.
					</p>
				</div>
			</div>

			<div className="dashboard-stats grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
				{statCards.map((card) => {
					const Icon = card.icon;

					return (
						<article
							key={card.label}
							className="dashboard-stat-card"
						>
							<div className="dashboard-stat-card__top">
								<span>
									{card.label}
								</span>

								<div className="dashboard-stat-card__icon">
									<Icon size={19} />
								</div>
							</div>

							<strong>
								{card.value}
							</strong>
						</article>
					);
				})}
			</div>

			<div className="dashboard-grid grid grid-cols-1 gap-5 xl:grid-cols-[1.4fr_1fr]">
				<section className="dashboard-panel">
					<div className="dashboard-panel__header">
						<div>
							<p>Analytics</p>
							<h2>
								Products created in{" "}
								{currentYear}
							</h2>
						</div>
					</div>

					<div className="dashboard-chart">
						{productsByMonth.map(
							(item) => {
								const height =
									Math.max(
										(item.count /
											maxMonthlyCount) *
											100,
										4,
									);

								return (
									<div
										key={
											item.month
										}
										className="dashboard-chart__column"
									>
										<div className="dashboard-chart__value">
											{item.count}
										</div>

										<div className="dashboard-chart__track">
											<div
												className="dashboard-chart__bar"
												style={{
													height: `${height}%`,
												}}
											/>
										</div>

										<span>
											{item.month}
										</span>
									</div>
								);
							},
						)}
					</div>
				</section>

				<section className="dashboard-panel">
					<div className="dashboard-panel__header">
						<div>
							<p>Activity</p>
							<h2>Recent activity</h2>
						</div>
					</div>

					<div className="dashboard-activity-list">
						{activities.length ? (
							activities.map((item) => (
								<div
									key={item._id}
									className="dashboard-activity"
								>
									<div className="dashboard-activity__dot" />

									<div>
										<strong>
											{item.user
												?.fullName ||
												"System"}
										</strong>

										<p>
											{
												item.description
											}
										</p>

										<span>
											{new Date(
												item.createdAt,
											).toLocaleString()}
										</span>
									</div>
								</div>
							))
						) : (
							<p className="dashboard-empty">
								No activity yet.
							</p>
						)}
					</div>
				</section>
			</div>

			<section className="dashboard-panel">
				<div className="dashboard-panel__header">
					<div>
						<p>Products</p>
						<h2>Latest products</h2>
					</div>
				</div>

				<div className="dashboard-table-wrapper">
					<table className="dashboard-table">
						<thead>
							<tr>
								<th>Product</th>
								<th>Category</th>
								<th>Type</th>
								<th>Status</th>
								<th>Created</th>
							</tr>
						</thead>

						<tbody>
							{latestProducts.length ? (
								latestProducts.map(
									(product) => (
										<tr
											key={
												product.id
											}
										>
											<td>
												<div className="dashboard-product">
													{product
														.thumbnail
														?.url ? (
														<img
															src={
																product
																	.thumbnail
																	.url
															}
															alt={
																product
																	.thumbnail
																	.alt ||
																product.name
															}
														/>
													) : (
														<div className="dashboard-product__placeholder">
															<Image size={16} />
														</div>
													)}

													<strong>
														{
															product.name
														}
													</strong>
												</div>
											</td>

											<td>
												{product
													.category
													?.name ||
													"—"}
											</td>

											<td>
												{
													product.type
												}
											</td>

											<td>
												<span
													className={`dashboard-status ${
														product.isActive
															? "dashboard-status--active"
															: ""
													}`}
												>
													{product.isActive
														? "Active"
														: "Inactive"}
												</span>
											</td>

											<td>
												{new Date(
													product.createdAt,
												).toLocaleDateString()}
											</td>
										</tr>
									),
								)
							) : (
								<tr>
									<td
										colSpan="5"
										className="dashboard-empty-row"
									>
										No products found.
									</td>
								</tr>
							)}
						</tbody>
					</table>
				</div>
			</section>
		</section>
	);
}