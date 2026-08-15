import { ChevronLeft, ChevronRight } from "lucide-react";

import { useEffect, useMemo, useState } from "react";

import "./Partners.css";

import bvm from "../../../assets/images/Partners/4bvm.png";
import oceanCapitalLogo from "../../../assets/images/Partners/84c9628ccd4ee 1.png";
import adecyn from "../../../assets/images/Partners/adecyn.png";
import brlab from "../../../assets/images/Partners/brlab.png";
import fairbreath from "../../../assets/images/Partners/fairbreath.png";
import fopaysi from "../../../assets/images/Partners/fopaysi.png";
import gangnam from "../../../assets/images/Partners/gangnam.png";
import gen from "../../../assets/images/Partners/gen.png";
import hedich from "../../../assets/images/Partners/hedich.png";
import lavrin from "../../../assets/images/Partners/lavrin.png";
import vacureTreatLogo from "../../../assets/images/Partners/LOGO-KYUNG-1 1.png";
import amiva from "../../../assets/images/Partners/logo_v_green 1.png";
import mint from "../../../assets/images/Partners/mint.png";
import mirave from "../../../assets/images/Partners/mirave.png";

const partners = [
	{
		id: 1,
		name: "Vacure:treat",
		type: "Beauty Partner",
		description: "Premium skincare brand based in Seoul.",
		logo: vacureTreatLogo,
		logoAlt: "Vacure Treat",
	},
	{
		id: 2,
		name: "Gen",
		type: "Beauty Partner",
		description: "Korean skincare and beauty partner.",
		logo: gen,
		logoAlt: "Gen",
	},
	{
		id: 3,
		name: "Ocean Capital",
		type: "Medical Partner",
		description: "Healthcare and medical business partner.",
		logo: oceanCapitalLogo,
		logoAlt: "Ocean Capital",
	},
	{
		id: 4,
		name: "4bvm",
		type: "Trade Partner",
		description: "Global trade and distribution partner.",
		logo: bvm,
		logoAlt: "4bvm",
	},
	{
		id: 5,
		name: "Fairbreath",
		type: "Medical Partner",
		description: "Healthcare and medical business partner.",
		logo: fairbreath,
		logoAlt: "Fairbreath",
	},
	{
		id: 6,
		name: "Fopaysi",
		type: "Global Partner",
		description: "International business development partner.",
		logo: fopaysi,
		logoAlt: "Fopaysi",
	},
	{
		id: 7,
		name: "Gangnam",
		type: "Beauty Partner",
		description: "Beauty and skincare business partner in Korea.",
		logo: gangnam,
		logoAlt: "Gangnam",
	},
	{
		id: 8,
		name: "Hedich",
		type: "Beauty Partner",
		description: "Korean beauty and aesthetic business partner.",
		logo: hedich,
		logoAlt: "Hedich",
	},
	{
		id: 9,
		name: "Lavrin",
		type: "Medical Partner",
		description: "Medical and healthcare business partner.",
		logo: lavrin,
		logoAlt: "Lavrin",
	},
	{
		id: 10,
		name: "Adecyn",
		type: "Trade Partner",
		description: "Global trade and distribution partner.",
		logo: adecyn,
		logoAlt: "Adecyn",
	},
	{
		id: 11,
		name: "Amiva",
		type: "Medical Partner",
		description: "Healthcare and medical business partner.",
		logo: amiva,
		logoAlt: "Amiva",
	},
	{
		id: 12,
		name: "Mint",
		type: "Global Partner",
		description: "International business development partner.",
		logo: mint,
		logoAlt: "Mint",
	},
	{
		id: 13,
		name: "Mirave",
		type: "Beauty Partner",
		description: "Beauty and skincare business partner.",
		logo: mirave,
		logoAlt: "Mirave",
	},
	{
		id: 14,
		name: "BR Lab",
		type: "Medical Partner",
		description: "Healthcare and medical business partner.",
		logo: brlab,
		logoAlt: "BR Lab",
	},
];

const PARTNERS_PER_PAGE = 3;

const AUTO_PLAY_DELAY = 3500;

export default function Partners() {
	const [currentPage, setCurrentPage] = useState(0);

	const [isPaused, setIsPaused] = useState(false);

	const totalPages = Math.ceil(partners.length / PARTNERS_PER_PAGE);

	const visiblePartners = useMemo(() => {
		const start = currentPage * PARTNERS_PER_PAGE;

		return partners.slice(start, start + PARTNERS_PER_PAGE);
	}, [currentPage]);

	useEffect(() => {
		if (isPaused || totalPages <= 1) {
			return undefined;
		}

		const interval = setInterval(() => {
			setCurrentPage((current) => (current === totalPages - 1 ? 0 : current + 1));
		}, AUTO_PLAY_DELAY);

		return () => {
			clearInterval(interval);
		};
	}, [isPaused, totalPages, currentPage]);

	const handlePrev = () => {
		setCurrentPage((current) => (current === 0 ? totalPages - 1 : current - 1));
	};

	const handleNext = () => {
		setCurrentPage((current) => (current === totalPages - 1 ? 0 : current + 1));
	};

	const handleDotClick = (index) => {
		setCurrentPage(index);
	};

	return (
		<section
			className="
				partners-section
				px-5 py-16
				md:px-8 md:py-20
				lg:px-6 lg:py-24
			"
		>
			<div className="partners-container">
				<div className="partners-heading">
					<p className="partners-eyebrow">
						<span />
						Our Partners
						<span />
					</p>

					<h2 className="partners-title">Trusted Partners &amp; Clients</h2>

					<p className="partners-description">
						A network of brands, clinics and global partners we collaborate with to deliver excellence
						across beauty, medical and trade.
					</p>
				</div>

				<div
					className="partners-carousel"
					onMouseEnter={() => setIsPaused(true)}
					onMouseLeave={() => setIsPaused(false)}
				>
					<button
						type="button"
						className="partners-arrow partners-arrow--prev"
						onClick={handlePrev}
						aria-label="Previous partners"
					>
						<ChevronLeft size={22} />
					</button>

					<div
						className="
							partners-grid
							grid
							grid-cols-1
							md:grid-cols-2
							lg:grid-cols-3
						"
					>
						{visiblePartners.map((partner) => (
							<article className="partner-card" key={partner.id}>
								<div className="partner-logo-wrapper">
									<img
										src={partner.logo}
										alt={partner.logoAlt}
										className="partner-logo"
										loading="lazy"
									/>
								</div>

								<div className="partner-divider" />

								<div className="partner-content">
									<span className="partner-name">{partner.name}</span>

									<h3>{partner.type}</h3>

									<p>{partner.description}</p>
								</div>
							</article>
						))}
					</div>

					<button
						type="button"
						className="partners-arrow partners-arrow--next"
						onClick={handleNext}
						aria-label="Next partners"
					>
						<ChevronRight size={22} />
					</button>
				</div>

				{totalPages > 1 && (
					<div className="partners-pagination">
						{Array.from(
							{
								length: totalPages,
							},
							(_, index) => (
								<button
									key={index}
									type="button"
									className={
										currentPage === index
											? "partners-pagination-item active"
											: "partners-pagination-item"
									}
									aria-label={`Partners slide ${index + 1}`}
									aria-current={currentPage === index ? "true" : undefined}
									onClick={() => handleDotClick(index)}
								/>
							),
						)}
					</div>
				)}
			</div>
		</section>
	);
}
