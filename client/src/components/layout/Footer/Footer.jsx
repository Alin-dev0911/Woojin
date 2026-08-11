import { Link } from "react-router-dom";
import logoGold from "/logo.png";
import "./Footer.css";

export default function Footer() {
	return (
		<footer className="site-footer">
			<div className="footer-container">

				<div
					className="
						footer-content
						grid grid-cols-1
						md:grid-cols-2
						lg:grid-cols-[1.3fr_1fr_0.8fr]
					"
				>
					{/* Left */}

					<div className="footer-brand">

						<img
							src={logoGold}
							alt="Woojin Global"
							className="footer-logo"
						/>

						<p className="footer-tagline">
							Global Beauty · Medical · Trade Solutions
						</p>

						<p className="footer-description">
							Delivering Korean excellence in beauty,
							medical, and global trade solutions.
						</p>

					</div>

					{/* Center */}

					<div className="footer-contact">

						<div className="footer-item">

							<h4>Address:</h4>

							<p>
								2nd floor, 44, Gangnam-daero 97-gil,
								Seocho-gu, Seoul, Republic of Korea
							</p>

						</div>

						<div className="footer-item">

							<h4>Email:</h4>

							<a href="mailto:justin@woojin-global.co.kr">
								justin@woojin-global.co.kr
							</a>

						</div>

						<div className="footer-item">

							<h4>Phone:</h4>

							<a href="tel:01030921709">
								010-3092-1709
							</a>

						</div>

					</div>

					{/* Right */}

					<nav className="footer-menu">

						<Link to="/">Home</Link>

						<Link to="/about">
							About Us
						</Link>

						<Link to="/beauty">
							Beauty
						</Link>

						<Link to="/medical">
							Medical & Service
						</Link>

						<Link to="/trade">
							Trade
						</Link>

						<Link to="/contact">
							Contact
						</Link>

					</nav>

				</div>

				<div className="footer-bottom">

					<p>
						© 2026 Designed & Developed by LinTech | Owned by Woojin Global
					</p>

				</div>

			</div>
		</footer>
	);
}
