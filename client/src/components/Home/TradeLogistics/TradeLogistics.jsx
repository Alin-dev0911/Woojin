import { useEffect, useState } from "react";

import { Link } from "react-router-dom";

import { getPublicProducts } from "../../../api/productApi";

import "./TradeLogistics.css";

import tradeCover from "../../../assets/images/trade-cover.png";

export default function TradeLogistics() {
	const [services, setServices] = useState([]);

	const [loading, setLoading] = useState(true);

	useEffect(() => {
		let cancelled = false;

		const fetchTradeServices = async () => {
			try {
				setLoading(true);

				const response = await getPublicProducts({
					type: "TRADE",
					page: 1,
					limit: 3,
				});

				if (!cancelled) {
					setServices(response.data?.products || []);
				}
			} catch (error) {
				console.error("Failed to load trade services:", error);

				if (!cancelled) {
					setServices([]);
				}
			} finally {
				if (!cancelled) {
					setLoading(false);
				}
			}
		};

		void fetchTradeServices();

		return () => {
			cancelled = true;
		};
	}, []);

	const getThumbnail = (item) => item.thumbnail?.url || item.images?.[0]?.url || "/images/placeholder-product.jpg";

	return (
		<section className="trade-section">
			<div className="trade-container">
				<div
					className="
						trade-top
						grid
						grid-cols-1
						md:grid-cols-[170px_1fr]
						lg:grid-cols-[180px_1fr]
					"
				>
					<img src={tradeCover} alt="WooJin Global Trade" className="trade-cover" />

					<div>
						<span className="trade-subtitle">Global Business</span>

						<h2>Trade & Logistics</h2>

						<p>
							End-to-end export, import and logistics solutions connecting Korean products with global
							markets.
						</p>

						<div className="trade-buttons">
							<Link to="/trade" className="btn-outline">
								Explore Trade
							</Link>

							<Link to="/contact" className="btn-gold">
								Request Consultation
							</Link>
						</div>
					</div>
				</div>

				{loading ? (
					<div className="trade-services-state">Loading trade services...</div>
				) : services.length === 0 ? (
					<div className="trade-services-state">No trade services available.</div>
				) : (
					<div
						className="
							trade-grid
							grid
							grid-cols-1
							sm:grid-cols-2
							lg:grid-cols-3
						"
					>
						{services.map((item) => (
							<Link key={item.id || item._id} to={`/products/${item.slug}`} className="trade-card">
								<div className="trade-image">
									<img src={getThumbnail(item)} alt={item.name} loading="lazy" />

									<span>{item.category?.name || "Trade"}</span>
								</div>

								<div className="trade-content">
									<small>{item.category?.name || "Global Trade"}</small>

									<h3>{item.name}</h3>

									{item.shortDescription && <p>{item.shortDescription}</p>}
								</div>
							</Link>
						))}
					</div>
				)}
			</div>
		</section>
	);
}
