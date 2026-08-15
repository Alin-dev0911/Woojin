import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getPublicProducts } from "../../../api/productApi";

import "./BeautySolutions.css";

import beautyThumb from "../../../assets/images/beauty-thumb.png";

export default function BeautySolutions() {
	const [products, setProducts] = useState([]);

	const [loading, setLoading] = useState(true);

	useEffect(() => {
		let cancelled = false;

		const fetchProducts = async () => {
			try {
				setLoading(true);

				const response = await getPublicProducts({
					type: "BEAUTY",
					page: 1,
					limit: 3,
				});

				if (!cancelled) {
					setProducts(response.data?.products || []);
				}
			} catch (error) {
				console.error("Failed to load beauty products:", error);

				if (!cancelled) {
					setProducts([]);
				}
			} finally {
				if (!cancelled) {
					setLoading(false);
				}
			}
		};

		void fetchProducts();

		return () => {
			cancelled = true;
		};
	}, []);

	const getThumbnail = (product) =>
		product.thumbnail?.url || product.images?.[0]?.url || "/images/placeholder-product.jpg";

	return (
		<section className="beauty-solutions">
			<div className="beauty-solutions__container">
				<div className="beauty-solutions__header">
					<div className="beauty-solutions__intro-image">
						<img src={beautyThumb} alt="WooJin beauty products" />
					</div>

					<div className="beauty-solutions__intro-content">
						<span className="beauty-solutions__label">WooJin Beauty Division</span>

						<h2 className="beauty-solutions__title">Beauty Business Solutions</h2>

						<p className="beauty-solutions__description">
							End-to-end K-beauty business solutions from concept development to global distribution.
						</p>

						<div className="beauty-solutions__actions flex-col sm:flex-row">
							<Link
								to="/beauty"
								className="
									beauty-solutions__button
									beauty-solutions__button--outline
								"
							>
								Explore Beauty
							</Link>

							<Link
								to="/contact"
								className="
									beauty-solutions__button
									beauty-solutions__button--gold
								"
							>
								Consult Our Experts
							</Link>
						</div>
					</div>
				</div>

				{loading ? (
					<div className="beauty-solutions__state">Loading beauty products...</div>
				) : products.length === 0 ? (
					<div className="beauty-solutions__state">No beauty products available.</div>
				) : (
					<div className="beauty-solutions__grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
						{products.map((product) => (
							<Link
								key={product.id || product._id}
								to={`/products/${product.slug}`}
								className="medical-card"
							>
								<div className="beauty-solutions__card-image">
									<span className="beauty-solutions__card-label">
										{product.category?.name || "Beauty"}
									</span>

									<img src={getThumbnail(product)} alt={product.name} loading="lazy" />
								</div>

								<div className="beauty-solutions__card-content">
									<span className="beauty-solutions__card-eyebrow">
										{product.category?.name || "Beauty Product"}
									</span>

									<h3>{product.name}</h3>

									{product.shortDescription && <p>{product.shortDescription}</p>}

									<div className="beauty-solutions__card-link">
										Learn More
										<span aria-hidden="true">→</span>
									</div>
								</div>
							</Link>
						))}
					</div>
				)}
			</div>
		</section>
	);
}
