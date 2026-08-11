import { Link } from "react-router-dom";
import "./TradeLogistics.css";
import tradeCover from "../../../assets/images/trade-cover.png";
import trade1 from "../../../assets/images/trade-1.png";
import trade2 from "../../../assets/images/trade-2.png";
import trade3 from "../../../assets/images/trade-3.png";
const services = [
	{
		tag: "Export Services",
		category: "Korean Product Export",
		title: "Exporting cosmetics and Korean products worldwide",
		image: trade1,
		link: "/trade/export",
	},
	{
		tag: "Documentation",
		category: "Regulatory & Compliance",
		title: "Handling certifications and customs documentation",
		image: trade2,
		link: "/trade/documentation",
	},
	{
		tag: "Logistics Support",
		category: "Global Distribution",
		title: "Reliable logistics solutions ensuring safe delivery",
		image: trade3,
		link: "/trade/logistics",
	},
];

export default function TradeLogistics() {
	return (
		<section className="trade-section">
			<div className="trade-container">
				<div
					className="
						trade-top
						grid grid-cols-1
						md:grid-cols-[170px_1fr]
						lg:grid-cols-[180px_1fr]
					"
				>
					<img src={tradeCover} alt="" className="trade-cover" />

					<div>
						<span className="trade-subtitle">Global Business</span>

						<h2>Trade & Logistics</h2>

						<p>
							End-to-end export, import and logistics solutions connecting Korean products with global
							markets.
						</p>

						<div className="trade-buttons">
							<Link to="/trade" className="btn-outline">
								Explore Trade
							</Link>

							<Link to="/contact" className="btn-gold">
								Request Consultation
							</Link>
						</div>
					</div>
				</div>

				<div
					className="
						trade-grid
						grid
						grid-cols-1
						sm:grid-cols-2
						lg:grid-cols-3
					"
				>
					{services.map((item) => (
						<Link key={item.title} to={item.link} className="trade-card">
							<div className="trade-image">
								<img src={item.image} alt="" />

								<span>{item.tag}</span>
							</div>

							<div className="trade-content">
								<small>{item.category}</small>

								<h3>{item.title}</h3>
							</div>
						</Link>
					))}
				</div>
			</div>
		</section>
	);
}
