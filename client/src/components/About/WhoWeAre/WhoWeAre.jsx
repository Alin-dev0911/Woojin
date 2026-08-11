import "./WhoWeAre.css";
import WhoWeAreImg from "../../../assets/images/about/who-we-are.png";
const companyValues = [
	{
		title: "MISSION",
		description:
			"WOOJIN GLOBAL is committed to connecting Korea with international markets through comprehensive solutions in beauty, healthcare, and global trade. We deliver high-quality products and services that enhance quality of life while creating sustainable value for partners and customers worldwide.",
	},
	{
		title: "VISION",
		description:
			"To become a leading and trusted global company in beauty, healthcare, and international trade by driving innovation, expanding global markets, and building long-term sustainable partnerships worldwide.",
	},
];

const coreValues = [
	{
		name: "Quality",
		description: "High standards in every product and service.",
	},
	{
		name: "Innovation",
		description: "Creating solutions for global markets.",
	},
	{
		name: "Integrity",
		description: "Building trust through professionalism.",
	},
	{
		name: "Collaboration",
		description: "Growing with sustainable partnerships.",
	},
	{
		name: "Customer Focus",
		description: "Prioritizing customer value and experience.",
	},
];

export default function WhoWeAre() {
	return (
		<section className="who-we-are">
			<div className="container who-we-are__container">
				<div className="who-we-are__top">
					<div className="who-we-are__visual">
						<div className="who-we-are__image-wrapper">
							<img src={WhoWeAreImg} alt="Woojin Global business location in Korea" />
						</div>
					</div>

					<div className="who-we-are__content">
						<p className="who-we-are__eyebrow">WOOJIN GLOBAL</p>

						<h2 className="who-we-are__title">WHO WE ARE ?</h2>

						<div className="who-we-are__description">
							<p>
								WOOJIN GLOBAL is a Korea-based business partner specializing in beauty, healthcare, and
								international trade. We help brands expand across markets through OEM/ODM solutions,
								distribution, localization, sourcing, and strategic business consulting.
							</p>

							<p>
								With extensive industry experience and a strong global network, we bridge opportunities
								between Korea and international markets, creating sustainable growth through trust,
								innovation, and long-term partnerships.
							</p>
						</div>
					</div>
				</div>

				<div className="who-we-are__cards">
					{companyValues.map((item) => (
						<article className="who-we-are__card" key={item.title}>
							<h3>{item.title}</h3>
							<p>{item.description}</p>
						</article>
					))}

					<article className="who-we-are__card who-we-are__card--core">
						<h3>Core Values</h3>

						<ul>
							{coreValues.map((item) => (
								<li key={item.name}>
									<strong>{item.name}:</strong> <span>{item.description}</span>
								</li>
							))}
						</ul>
					</article>
				</div>
			</div>
		</section>
	);
}
