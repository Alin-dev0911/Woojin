import { Link } from "react-router-dom";
import aboutHero from "../../../assets/images/about/about-hero.png";
import "./AboutHero.css";

export default function AboutHero() {
	return (
		<section className="about-hero">
			<div className="about-hero__background">
				<img src={aboutHero} alt="Woojin Global products" />
			</div>

			<div className="about-hero__overlay"></div>

			<div className="container about-hero__container">
				<div className="about-hero__content">
					<h1 className="about-hero__title">About WOOJIN GLOBAL</h1>

					<p className="about-hero__description">
						WOOJIN GLOBAL is a total business solution provider connecting Korea to global markets, with a
						strong focus on Vietnam and Southeast Asia.
					</p>

					<p className="about-hero__description">
						Guided by our vision, “From Korea to Global – Total Business Solution,” we go beyond consulting
						by actively executing and scaling business operations for our partners. We help brands not only
						enter new markets, but succeed and grow sustainably.
					</p>

					<Link to="/contact" className="about-hero__button">
						Contact Us
					</Link>
				</div>
			</div>
		</section>
	);
}
