import { useEffect, useMemo, useState } from "react";

import { getPublicProducts } from "../../../api/productApi";

import "./medicalAllProducts.css";

const PRODUCTS_PER_PAGE = 8;

export default function medicalAllProducts() {
	const [products, setProducts] = useState([]);

	const [loading, setLoading] = useState(true);

	const [activeCategory, setActiveCategory] = useState("ALL");

	const [currentPage, setCurrentPage] = useState(1);

	useEffect(() => {
		let cancelled = false;

		const fetchProducts = async () => {
			try {
				setLoading(true);

				const response = await getPublicProducts({
					type: "MEDICAL",
					page: 1,
					limit: 100,
				});

				if (!cancelled) {
					setProducts(response.data?.products || []);
				}
			} catch (error) {
				console.error("Failed to load medical products:", error);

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

	const categories = useMemo(() => {
		const map = new Map();

		products.forEach((product) => {
			const category = product.category;

			if (!category) {
				return;
			}

			const id = category.id || category._id;

			if (!id) {
				return;
			}

			if (!map.has(id)) {
				map.set(id, category);
			}
		});

		return Array.from(map.values());
	}, [products]);

	const visibleProducts = useMemo(() => {
		if (activeCategory === "ALL") {
			return products;
		}

		return products.filter((product) => {
			const categoryId = product.category?.id || product.category?._id;

			return categoryId === activeCategory;
		});
	}, [products, activeCategory]);

	const totalPages = Math.max(Math.ceil(visibleProducts.length / PRODUCTS_PER_PAGE), 1);

	const paginatedProducts = useMemo(() => {
		const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;

		return visibleProducts.slice(startIndex, startIndex + PRODUCTS_PER_PAGE);
	}, [visibleProducts, currentPage]);

	useEffect(() => {
		if (currentPage > totalPages) {
			setCurrentPage(1);
		}
	}, [currentPage, totalPages]);

	const handleCategoryChange = (categoryId) => {
		setActiveCategory(categoryId);
		setCurrentPage(1);
	};

	const getThumbnail = (product) =>
		product.thumbnail?.url || product.images?.[0]?.url || "/images/placeholder-product.jpg";

	return (
		<section className="medical-all">
			<div
				className="
					container
					mx-auto
					w-full
					px-4
					sm:px-5
					md:px-6
					lg:px-8
				"
			>
				<div className="medical-all__inner">
					<div className="medical-all__heading">
						<span>ALL MEDICAL PRODUCTS</span>

						<h2
							className="
								text-[27px]
								sm:text-[31px]
								md:text-[36px]
								lg:text-[42px]
							"
						>
							Explore Our Medical Collection
						</h2>
					</div>

					{categories.length > 0 && (
						<div className="medical-all__filters">
							<button
								type="button"
								className={
									activeCategory === "ALL"
										? "medical-all__filter medical-all__filter--active"
										: "medical-all__filter"
								}
								onClick={() => handleCategoryChange("ALL")}
							>
								All
							</button>

							{categories.map((category) => {
								const id = category.id || category._id;

								return (
									<button
										key={id}
										type="button"
										className={
											activeCategory === id
												? "medical-all__filter medical-all__filter--active"
												: "medical-all__filter"
										}
										onClick={() => handleCategoryChange(id)}
									>
										{category.name}
									</button>
								);
							})}
						</div>
					)}

					{loading ? (
						<div className="medical-all__state">Loading products...</div>
					) : paginatedProducts.length === 0 ? (
						<div className="medical-all__state">No products found.</div>
					) : (
						<>
							<div
								className="
									medical-all__grid
									grid
									grid-cols-1
									gap-5
									sm:grid-cols-2
									lg:grid-cols-3
									xl:grid-cols-4
									xl:gap-6
								"
							>
								{paginatedProducts.map((product) => (
									<article key={product.id || product._id} className="medical-all-card">
										<div className="medical-all-card__image">
											<img src={getThumbnail(product)} alt={product.name} loading="lazy" />
										</div>

										<div className="medical-all-card__content">
											<span>{product.category?.name || "medical"}</span>

											<h3>{product.name}</h3>

											{product.shortDescription && <p>{product.shortDescription}</p>}
										</div>
									</article>
								))}
							</div>

							{totalPages > 1 && (
								<div className="medical-all__pagination">
									<button
										type="button"
										className="medical-all__pagination-arrow"
										disabled={currentPage === 1}
										onClick={() => setCurrentPage((page) => page - 1)}
									>
										‹
									</button>

									{Array.from(
										{
											length: totalPages,
										},
										(_, index) => index + 1,
									).map((page) => (
										<button
											key={page}
											type="button"
											className={
												currentPage === page
													? "medical-all__pagination-page medical-all__pagination-page--active"
													: "medical-all__pagination-page"
											}
											onClick={() => setCurrentPage(page)}
										>
											{page}
										</button>
									))}

									<button
										type="button"
										className="medical-all__pagination-arrow"
										disabled={currentPage === totalPages}
										onClick={() => setCurrentPage((page) => page + 1)}
									>
										›
									</button>
								</div>
							)}
						</>
					)}
				</div>
			</div>
		</section>
	);
}
