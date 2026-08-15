import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getPublicProducts } from "../../../api/productApi.js";

import "./BusinessAreas.css";

const businessAreas = [
	{
		number: "01",
		type: "BEAUTY",
		title: "Beauty Solutions",
		description:
			"We support beauty brands through OEM/ODM development, product sourcing, distribution, and market expansion.",
		link: "/beauty",
	},

	{
		number: "02",
		type: "MEDICAL",
		title: "Medical & Service",
		description:
			"We connect trusted healthcare products and professional services with international partners and customers.",
		link: "/medical-service",
	},

	{
		number: "03",
		type: "TRADE",
		title: "Trade & Global Market",
		description:
			"We provide strategic trade, localization, distribution, and market-entry solutions between Korea and global markets.",
		link: "/trade",
	},
];

export default function BusinessAreas() {
	const [images, setImages] = useState({
		BEAUTY: "",
		MEDICAL: "",
		TRADE: "",
	});

	const [loading, setLoading] = useState(true);

	useEffect(() => {
		let cancelled = false;

		const fetchBusinessImages = async () => {
			try {
				setLoading(true);

				const [beautyResponse, medicalResponse, tradeResponse] = await Promise.all([
					getPublicProducts({
						type: "BEAUTY",
						featured: true,
						page: 1,
						limit: 1,
					}),

					getPublicProducts({
						type: "MEDICAL",
						featured: true,
						page: 1,
						limit: 1,
					}),

					getPublicProducts({
						type: "TRADE",
						featured: true,
						page: 1,
						limit: 1,
					}),
				]);

				if (cancelled) {
					return;
				}

				const beautyProduct = beautyResponse.data?.products?.[0];

				const medicalProduct = medicalResponse.data?.products?.[0];

				const tradeProduct = tradeResponse.data?.products?.[0];

				setImages({
					BEAUTY: beautyProduct?.thumbnail?.url || beautyProduct?.images?.[0]?.url || "",

					MEDICAL: medicalProduct?.thumbnail?.url || medicalProduct?.images?.[0]?.url || "",

					TRADE: tradeProduct?.thumbnail?.url || tradeProduct?.images?.[0]?.url || "",
				});
			} catch (error) {
				console.error("Failed to load business areas:", error);
			} finally {
				if (!cancelled) {
					setLoading(false);
				}
			}
		};

		void fetchBusinessImages();

		return () => {
			cancelled = true;
		};
	}, []);

	return (
		<section className="business-areas">
			<div className="business-areas__container">
				<div className="business-areas__heading">
					<div>
						<p className="business-areas__eyebrow">OUR BUSINESS</p>

						<h2 className="business-areas__title">
							WHAT WE <span>DO</span>
						</h2>
					</div>

					<p className="business-areas__intro">
						From beauty and healthcare to international trade, WOOJIN GLOBAL provides practical solutions
						that help brands enter new markets, operate effectively, and grow sustainably.
					</p>
				</div>

				<div className="business-areas__grid">
					{businessAreas.map((item) => (
						<article className="business-card" key={item.number}>
							<div className="business-card__image">
								{images[item.type] ? (
									<img src={images[item.type]} alt={item.title} loading="lazy" />
								) : (
									<div className="business-card__placeholder">
										{loading ? "Loading..." : "No image"}
									</div>
								)}

								<div className="business-card__overlay" />

								<span className="business-card__number">{item.number}</span>
							</div>

							<div className="business-card__content">
								<h3>{item.title}</h3>

								<p>{item.description}</p>

								<Link to={item.link} className="business-card__link">
									<span>Explore More</span>

									<span aria-hidden="true">↗</span>
								</Link>
							</div>
						</article>
					))}
				</div>
			</div>
		</section>
	);
}
