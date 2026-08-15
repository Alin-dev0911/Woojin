import { useEffect, useMemo, useState } from "react";

import { Link, useNavigate, useParams } from "react-router-dom";

import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";

import { getPublicProductDetail } from "../../api/productApi.js";
import RelatedProducts from "../../components/ProductDetail/RelatedProducts/RelatedProducts.jsx";

import "./ProductDetail.css";

export default function ProductDetail() {
	const { slug } = useParams();

	const navigate = useNavigate();

	const [product, setProduct] = useState(null);

	const [loading, setLoading] = useState(true);

	const [error, setError] = useState("");

	const [activeImageIndex, setActiveImageIndex] = useState(0);

	useEffect(() => {
		window.scrollTo({
			top: 0,
			left: 0,
			behavior: "instant",
		});
	}, [slug]);

	useEffect(() => {
		let cancelled = false;

		const fetchProduct = async () => {
			try {
				setLoading(true);
				setError("");

				const response = await getPublicProductDetail(slug);

				if (!cancelled) {
					setProduct(response.data?.product || null);

					setActiveImageIndex(0);
				}
			} catch (requestError) {
				console.error("Failed to load product:", requestError);

				if (!cancelled) {
					setError("Product not found.");
				}
			} finally {
				if (!cancelled) {
					setLoading(false);
				}
			}
		};

		if (slug) {
			void fetchProduct();
		}

		return () => {
			cancelled = true;
		};
	}, [slug]);

	const productImages = useMemo(() => {
		if (!product) {
			return [];
		}

		const images = [];

		if (product.thumbnail?.url) {
			images.push({
				url: product.thumbnail.url,
				alt: product.thumbnail.alt || product.name,
				publicId: product.thumbnail.publicId || "thumbnail",
			});
		}

		(product.images || []).forEach((image, index) => {
			if (!image?.url) {
				return;
			}

			const duplicated = images.some((item) => item.url === image.url);

			if (duplicated) {
				return;
			}

			images.push({
				url: image.url,

				alt: image.alt || `${product.name} ${index + 1}`,

				publicId: image.publicId || `image-${index}`,
			});
		});

		if (images.length === 0) {
			images.push({
				url: "/images/placeholder-product.jpg",
				alt: product.name,
				publicId: "placeholder",
			});
		}

		return images;
	}, [product]);

	if (loading) {
		return <div className="product-detail-state">Loading product...</div>;
	}

	if (error || !product) {
		return <div className="product-detail-state">{error || "Product not found."}</div>;
	}

	const activeImage = productImages[activeImageIndex] || productImages[0];

	const handlePreviousImage = () => {
		setActiveImageIndex((current) => (current === 0 ? productImages.length - 1 : current - 1));
	};

	const handleNextImage = () => {
		setActiveImageIndex((current) => (current === productImages.length - 1 ? 0 : current + 1));
	};

	return (
		<main className="product-detail">
			<div
				className="
					product-detail__container
					w-full
					px-4
					sm:px-5
					md:px-6
					lg:px-8
				"
			>
				<div
					className="
						product-detail__grid
						grid
						grid-cols-1
						lg:grid-cols-2
					"
				>
					<div className="product-detail__left">
						<div className="product-detail__gallery">
							<div className="product-detail__image">
								<img src={activeImage?.url} alt={activeImage?.alt || product.name} />

								{productImages.length > 1 && (
									<>
										<button
											type="button"
											className="product-detail__image-arrow product-detail__image-arrow--prev"
											onClick={handlePreviousImage}
											aria-label="Previous product image"
										>
											<ChevronLeft size={22} />
										</button>

										<button
											type="button"
											className="product-detail__image-arrow product-detail__image-arrow--next"
											onClick={handleNextImage}
											aria-label="Next product image"
										>
											<ChevronRight size={22} />
										</button>
									</>
								)}
							</div>

							{productImages.length > 1 && (
								<div className="product-detail__thumbnails">
									{productImages.map((image, index) => (
										<button
											key={image.publicId || image.url || index}
											type="button"
											className={
												activeImageIndex === index
													? "product-detail__thumbnail product-detail__thumbnail--active"
													: "product-detail__thumbnail"
											}
											onClick={() => setActiveImageIndex(index)}
											aria-label={`View product image ${index + 1}`}
										>
											<img
												src={image.url}
												alt={image.alt || `${product.name} ${index + 1}`}
												loading="lazy"
											/>
										</button>
									))}
								</div>
							)}
						</div>
					</div>

					<div className="product-detail__content">
						<span className="product-detail__area">{product.type || "Product"}</span>

						<h1>{product.name}</h1>

						{product.shortDescription && <p className="product-detail__lead">{product.shortDescription}</p>}

						{product.description && (
							<div className="product-detail__description">{product.description}</div>
						)}

						{product.specifications?.length > 0 && (
							<div className="product-detail__specs">
								<h2>Specifications</h2>

								{product.specifications.map((spec, index) => (
									<div key={spec.id || spec._id || index} className="product-detail__spec-row">
										<span>{spec.title || spec.label || spec.name}</span>

										<strong>{spec.value}</strong>
									</div>
								))}
							</div>
						)}

						<Link to="/contact" className="product-detail__contact">
							Request Consultation
						</Link>
					</div>
				</div>
				<div
					className="
		product-detail__grid
		grid
		grid-cols-1
		lg:grid-cols-2
	"
				>
					{/* gallery */}

					{/* product content */}
				</div>

				<RelatedProducts product={product} />

				<div className="product-detail__back-wrap">
					<button type="button" className="product-detail__back" onClick={() => navigate(-1)}>
						<span className="product-detail__back-icon">
							<ArrowLeft size={17} strokeWidth={1.8} />
						</span>

						<span>Back</span>
					</button>
				</div>
			</div>
		</main>
	);
}
