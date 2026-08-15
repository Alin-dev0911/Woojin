import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import { getPublicProducts } from "../../../api/productApi";

import "./MedicalSolutions.css";

import img1 from "../../../assets/images/0I0A2365.jpg";

function MedicalSolutions() {
	const sliderRef = useRef(null);

	const [services, setServices] = useState([]);

	const [loading, setLoading] = useState(true);

	const [activeIndex, setActiveIndex] = useState(0);

	useEffect(() => {
		let cancelled = false;

		const fetchMedicalServices = async () => {
			try {
				setLoading(true);

				const response = await getPublicProducts({
					type: "MEDICAL",
					page: 1,
					limit: 4,
				});

				if (!cancelled) {
					setServices(response.data?.products || []);
				}
			} catch (error) {
				console.error("Failed to load medical services:", error);

				if (!cancelled) {
					setServices([]);
				}
			} finally {
				if (!cancelled) {
					setLoading(false);
				}
			}
		};

		void fetchMedicalServices();

		return () => {
			cancelled = true;
		};
	}, []);

	const getThumbnail = (service) => service.thumbnail?.url || service.images?.[0]?.url || img1;

	const handleScroll = () => {
		const slider = sliderRef.current;

		if (!slider) {
			return;
		}

		const firstCard = slider.querySelector(".medical-card");

		if (!firstCard) {
			return;
		}

		const cardWidth = firstCard.offsetWidth;

		const gap = 22;

		const index = Math.round(slider.scrollLeft / (cardWidth + gap));

		setActiveIndex(Math.min(index, services.length - 1));
	};

	const scrollToCard = (index) => {
		const slider = sliderRef.current;

		const firstCard = slider?.querySelector(".medical-card");

		if (!slider || !firstCard) {
			return;
		}

		const gap = 22;

		const position = index * (firstCard.offsetWidth + gap);

		slider.scrollTo({
			left: position,
			behavior: "smooth",
		});

		setActiveIndex(index);
	};

	return (
		<section className="medical-solutions">
			<div className="medical-solutions-container">
				<div className="medical-solutions-intro">
					<div className="medical-intro-image-wrapper">
						<img src={img1} alt="Woojin medical and lifestyle services" className="medical-intro-image" />
					</div>

					<div className="medical-intro-content">
						<span className="medical-section-label">Medical Care in Korea</span>

						<h2 className="medical-section-title">Medical &amp; Lifestyle Solutions</h2>

						<p className="medical-section-description">
							Premium Korean medical, legal and lifestyle services tailored for international clients
							seeking trusted and seamless solutions.
						</p>

						<div className="medical-intro-actions">
							<Link to="/medical-service" className="medical-button medical-button-outline">
								Explore Services
							</Link>

							<Link to="/contact" className="medical-button medical-button-primary">
								Book a Consultation
							</Link>
						</div>
					</div>
				</div>

				{loading ? (
					<div className="medical-solutions-state">Loading medical services...</div>
				) : services.length === 0 ? (
					<div className="medical-solutions-state">No medical services available.</div>
				) : (
					<>
						<div
							ref={sliderRef}
							className="
								medical-services-slider
								grid
								grid-cols-1
								sm:grid-cols-2
								lg:flex
							"
							onScroll={handleScroll}
						>
							{services.map((service) => (
								<Link
									key={service.id || service._id}
									to={`/products/${service.slug}`}
									className="medical-card"
								>
									<div className="medical-card-image-wrapper">
										<img
											src={getThumbnail(service)}
											alt={service.name}
											className="medical-card-image"
											loading="lazy"
										/>

										<span className="medical-card-tag">{service.category?.name || "Medical"}</span>

										<div className="medical-card-overlay" />
									</div>

									<div className="medical-card-content">
										<span className="medical-card-category">
											{service.category?.name || "Medical Service"}
										</span>

										<h3 className="medical-card-title">{service.name}</h3>

										{service.shortDescription && (
											<p className="medical-card-description">{service.shortDescription}</p>
										)}

										<div className="medical-card-link">
											Learn More
											<span aria-hidden="true">→</span>
										</div>
									</div>
								</Link>
							))}
						</div>

						{services.length > 1 && (
							<div className="medical-slider-pagination lg:flex hidden">
								{services.map((service, index) => (
									<button
										key={service.id || service._id}
										type="button"
										aria-label={`Go to service ${index + 1}`}
										className={`medical-pagination-dot ${activeIndex === index ? "active" : ""}`}
										onClick={() => scrollToCard(index)}
									/>
								))}
							</div>
						)}
					</>
				)}
			</div>
		</section>
	);
}

export default MedicalSolutions;
