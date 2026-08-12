import { ArrowLeft, ArrowRight } from "lucide-react";

import { useEffect, useState } from "react";

import { Navigation, Pagination } from "swiper/modules";

import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { getPublicProducts } from "../../../api/productApi";

import "./TradeProducts.css";

export default function TradeProducts() {
	const [products, setProducts] = useState([]);

	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const fetchProducts = async () => {
			try {
				setLoading(true);

				const response = await getPublicProducts({
					type: "TRADE",
					featured: true,
					page: 1,
					limit: 20,
				});

				setProducts(response.data?.products || []);
			} catch (error) {
				console.error("Failed to load popular trade products:", error);

				setProducts([]);
			} finally {
				setLoading(false);
			}
		};

		void fetchProducts();
	}, []);

	const getThumbnail = (product) =>
		product.thumbnail?.url || product.images?.[0]?.url || "/images/placeholder-product.jpg";

	return (
		<section className="trade-popular">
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
				<div
					className="
						mx-auto
						mb-10
						max-w-3xl
						text-center
						md:mb-12
						lg:mb-14
					"
				>
					<span className="trade-popular__eyebrow">POPULAR TRADE SOLUTIONS</span>

					<h2
						className="
							mt-3
							text-[27px]
							font-semibold
							leading-[1.15]
							sm:text-[31px]
							md:text-[36px]
							lg:text-[42px]
						"
					>
						How We Can Help Your Business
					</h2>

					<p
						className="
							mx-auto
							mt-4
							max-w-2xl
							text-sm
							leading-7
							sm:text-[15px]
							md:text-base
						"
					>
						Explore selected trade products and healthcare solutions from our trusted partners.
					</p>
				</div>

				{/* State */}
				{loading ? (
					<div className="trade-popular__state">Loading trade solutions...</div>
				) : products.length === 0 ? (
					<div className="trade-popular__state">No featured trade solutions.</div>
				) : (
					<div className="trade-popular__slider">
						<button
							type="button"
							className="trade-popular__prev hidden lg:flex"
							aria-label="Previous products"
						>
							<ArrowLeft size={18} />
						</button>

						<div className="trade-popular__viewport">
							<Swiper
								modules={[Navigation, Pagination]}
								navigation={{
									prevEl: ".trade-popular__prev",
									nextEl: ".trade-popular__next",
								}}
								pagination={{
									el: ".trade-popular__pagination",
									clickable: true,
								}}
								watchOverflow
								spaceBetween={24}
								slidesPerView={1}
								breakpoints={{
									0: {
										slidesPerView: 1,
										spaceBetween: 14,
									},
									576: {
										slidesPerView: 2,
										spaceBetween: 16,
									},
									768: {
										slidesPerView: 2,
										spaceBetween: 20,
									},
									992: {
										slidesPerView: 3,
										spaceBetween: 22,
									},
									1200: {
										slidesPerView: 4,
										spaceBetween: 24,
									},
								}}
								className="trade-popular__swiper"
							>
								{products.map((product) => (
									<SwiperSlide key={product.id || product._id} className="trade-popular__slide">
										<article className="trade-popular-card">
											<div className="trade-popular-card__image">
												<img src={getThumbnail(product)} alt={product.name} loading="lazy" />
											</div>

											<div className="trade-popular-card__content">
												<span>{product.category?.name || "trade"}</span>

												<h3>{product.name}</h3>

												{product.shortDescription && <p>{product.shortDescription}</p>}
											</div>
										</article>
									</SwiperSlide>
								))}
							</Swiper>
						</div>

						<button type="button" className="trade-popular__next hidden lg:flex" aria-label="Next products">
							<ArrowRight size={18} />
						</button>

						<div className="trade-popular__pagination" />
					</div>
				)}
			</div>
		</section>
	);
}
