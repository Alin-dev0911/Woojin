import { useEffect, useState } from "react";

import { Link } from "react-router-dom";

import { ArrowUpRight } from "lucide-react";

import { getPublicProducts } from "../../../api/productApi.js";

import "./RelatedProducts.css";

const MAX_RELATED_PRODUCTS = 4;

export default function RelatedProducts({ product }) {
	const [relatedProducts, setRelatedProducts] = useState([]);

	const [loading, setLoading] = useState(true);

	useEffect(() => {
		if (!product) {
			return;
		}

		let cancelled = false;

		const fetchRelatedProducts = async () => {
			try {
				setLoading(true);

				const categoryId = product.category?.id || product.category?._id || product.category;

				let collectedProducts = [];

				if (categoryId) {
					const categoryResponse = await getPublicProducts({
						type: product.type,
						category: categoryId,
						page: 1,
						limit: 8,
					});

					collectedProducts = categoryResponse.data?.products || [];
				}

				collectedProducts = collectedProducts.filter((item) => item.slug !== product.slug);

				if (collectedProducts.length < MAX_RELATED_PRODUCTS) {
					const typeResponse = await getPublicProducts({
						type: product.type,
						page: 1,
						limit: 12,
					});

					const typeProducts = typeResponse.data?.products || [];

					typeProducts.forEach((item) => {
						if (item.slug === product.slug) {
							return;
						}

						const alreadyExists = collectedProducts.some(
							(existing) => (existing.id || existing._id) === (item.id || item._id),
						);

						if (!alreadyExists) {
							collectedProducts.push(item);
						}
					});
				}

				if (!cancelled) {
					setRelatedProducts(collectedProducts.slice(0, MAX_RELATED_PRODUCTS));
				}
			} catch (error) {
				console.error("Failed to load related products:", error);

				if (!cancelled) {
					setRelatedProducts([]);
				}
			} finally {
				if (!cancelled) {
					setLoading(false);
				}
			}
		};

		void fetchRelatedProducts();

		return () => {
			cancelled = true;
		};
	}, [product]);

	const getThumbnail = (item) => item.thumbnail?.url || item.images?.[0]?.url || "/images/placeholder-product.jpg";

	if (!loading && relatedProducts.length === 0) {
		return null;
	}

	return (
		<section className="related-products">
			<div className="related-products__heading">
				<div>
					<span>YOU MAY ALSO LIKE</span>

					<h2>Related Products</h2>
				</div>

				<p>Explore more products from the same collection and business category.</p>
			</div>

			{loading ? (
				<div className="related-products__state">Loading related products...</div>
			) : (
				<div
					className="
						related-products__grid
						grid
						grid-cols-1
						gap-5
						sm:grid-cols-2
						lg:grid-cols-4
						lg:gap-6
					"
				>
					{relatedProducts.map((item) => (
						<Link key={item.id || item._id} to={`/products/${item.slug}`} className="related-product-card">
							<div className="related-product-card__image">
								<img src={getThumbnail(item)} alt={item.name} loading="lazy" />
							</div>

							<div className="related-product-card__content">
								<div className="related-product-card__top">
									<span>{item.category?.name || item.type || "Product"}</span>

									<ArrowUpRight size={16} />
								</div>

								<h3>{item.name}</h3>

								{item.shortDescription && <p>{item.shortDescription}</p>}
							</div>
						</Link>
					))}
				</div>
			)}
		</section>
	);
}
