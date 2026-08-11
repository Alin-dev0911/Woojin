import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import "./MedicalSolutions.css";
import img1 from "../../../assets/images/0I0A2365.jpg";
const services = [
	{
		id: 1,
		tag: "Hospital Network",
		category: "Aesthetic Surgery",
		title: "Access to leading Korean hospitals",
		image: img1,
		link: "/services/aesthetic-surgery",
	},
	{
		id: 2,
		tag: "Professional Support",
		category: "Legal & Tax Consulting",
		title: "Corporate, visa and financial support",
		image: img1,
		link: "/services/legal-consulting",
	},
	{
		id: 3,
		tag: "Global Experience",
		category: "Medical Tour & Training",
		title: "Guided medical programs and training",
		image: img1,
		link: "/services/medical-tour",
	},
	{
		id: 4,
		tag: "Lifestyle Services",
		category: "Premium Lifestyle",
		title: "Personalized lifestyle solutions in Korea",
		image: img1,
		link: "/services/lifestyle",
	},
];

function MedicalSolutions() {
	const sliderRef = useRef(null);
	const [activeIndex, setActiveIndex] = useState(0);

	const handleScroll = () => {
		const slider = sliderRef.current;

		if (!slider) return;

		const firstCard = slider.querySelector(".medical-card");

		if (!firstCard) return;

		const cardWidth = firstCard.offsetWidth;
		const gap = 22;
		const index = Math.round(slider.scrollLeft / (cardWidth + gap));

		setActiveIndex(Math.min(index, services.length - 1));
	};

	const scrollToCard = (index) => {
		const slider = sliderRef.current;
		const firstCard = slider?.querySelector(".medical-card");

		if (!slider || !firstCard) return;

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
							<Link to="/services" className="medical-button medical-button-outline">
								Explore Services
							</Link>

							<Link to="/contact" className="medical-button medical-button-primary">
								Book a Consultation
							</Link>
						</div>
					</div>
				</div>

				<div
					ref={sliderRef}
					className="
						medical-services-slider
						grid grid-cols-1
						sm:grid-cols-2
						lg:flex
					"
					onScroll={handleScroll}
				>
					{services.map((service) => (
						<Link key={service.id} to={service.link} className="medical-card">
							<div className="medical-card-image-wrapper">
								<img src={service.image} alt={service.category} className="medical-card-image" />

								<span className="medical-card-tag">{service.tag}</span>

								<div className="medical-card-overlay" />
							</div>

							<div className="medical-card-content">
								<span className="medical-card-category">{service.category}</span>

								<h3 className="medical-card-title">{service.title}</h3>
							</div>
						</Link>
					))}
				</div>

				<div className="medical-slider-pagination lg:flex hidden">
					{services.map((service, index) => (
						<button
							key={service.id}
							type="button"
							aria-label={`Go to service ${index + 1}`}
							className={`medical-pagination-dot ${activeIndex === index ? "active" : ""}`}
							onClick={() => scrollToCard(index)}
						/>
					))}
				</div>

			</div>
		</section>
	);
}

export default MedicalSolutions;
