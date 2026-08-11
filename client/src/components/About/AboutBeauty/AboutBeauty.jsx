import { Link } from "react-router-dom";
import beautyIcon from "../../../assets/images/about/avatar.png";
import "./AboutBeauty.css";

export default function AboutBeauty() {
	return (
		<section className="about-beauty">
			<div className="about-beauty__overlay"></div>

			<div className="container about-beauty__container">
				<div className="about-beauty__icon">
					<img src={beautyIcon} alt="Woojin Global beauty product" />
				</div>

				<div className="about-beauty__content">
					<h2 className="about-beauty__title">WOOJIN GLOBAL</h2>

					<p className="about-beauty__category">Beauty · Care · Trade</p>

					<p className="about-beauty__subtitle">Modern Beauty &amp; Self-Care</p>

					<p className="about-beauty__description">
						A calming space where beauty meets wellness — created to help you relax, restore confidence, and
						embrace your natural beauty.
					</p>
				</div>

				<Link to="/contact" className="about-beauty__button">
					Get in Touch
				</Link>
			</div>
		</section>
	);
}
