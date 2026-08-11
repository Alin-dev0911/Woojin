import "./Partners.css";

import vacureTreatLogo from "../../../assets/images/partners/LOGO-KYUNG-1 1.png";
import amivaLogo from "../../../assets/images/partners/84c9628ccd4ee 1.png";
import oceanCapitalLogo from "../../../assets/images/partners/logo_v_green 1.png";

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
		name: "Amiva",
		type: "Beauty Partner",
		description: "Leading aesthetic clinic in Korea.",
		logo: amivaLogo,
		logoAlt: "Amiva",
	},
	{
		id: 3,
		name: "Ocean Capital",
		type: "Medical Partner",
		description: "Leading aesthetic clinic in Korea.",
		logo: oceanCapitalLogo,
		logoAlt: "Ocean Capital",
	},
];

export default function Partners() {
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
					className="
						partners-grid
						grid grid-cols-1
						md:grid-cols-2
						lg:grid-cols-3
					"
				>
					{partners.map((partner) => (
						<article className="partner-card" key={partner.id}>
							<div className="partner-logo-wrapper">
								<img src={partner.logo} alt={partner.logoAlt} className="partner-logo" />
							</div>

							<div className="partner-divider" />

							<div className="partner-content">
								<h3>{partner.type}</h3>

								<p>{partner.description}</p>
							</div>
						</article>
					))}
				</div>

				<div className="partners-pagination">
					<button type="button" className="partners-pagination-item active" aria-label="Partners slide 1" />

					<button type="button" className="partners-pagination-item" aria-label="Partners slide 2" />

					<button type="button" className="partners-pagination-item" aria-label="Partners slide 3" />
				</div>
			</div>
		</section>
	);
}
