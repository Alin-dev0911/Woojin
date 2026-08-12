import { ArrowRight } from "lucide-react";

import { useEffect, useState } from "react";

import { Link } from "react-router-dom";
import img1 from "../../../assets/images/Trade/trade-hero-1.png";
import img2 from "../../../assets/images/Trade/trade-hero-2.png";
import img3 from "../../../assets/images/Trade/trade-hero-3.png";
import img4 from "../../../assets/images/Trade/trade-hero-4.png";

import "./TradeHero.css";

const heroSlides = [
	{
		id: 1,
		image: img1,
	},
	{
		id: 2,
		image: img2,
	},
	{
		id: 3,
		image: img3,
	},
	{
		id: 4,
		image: img4,
	},
];

export default function TradeHero() {
	const [activeSlide, setActiveSlide] = useState(0);

	useEffect(() => {
		const interval = setInterval(() => {
			setActiveSlide((current) => (current === heroSlides.length - 1 ? 0 : current + 1));
		}, 5000);

		return () => clearInterval(interval);
	}, []);

	return (
		<section className="trade-hero">
			{/* BACKGROUND SLIDER */}
			<div className="trade-hero__slides">
				{heroSlides.map((slide, index) => (
					<div
						key={slide.id}
						className={`trade-hero__slide ${activeSlide === index ? "trade-hero__slide--active" : ""}`}
						style={{
							backgroundImage: `url(${slide.image})`,
						}}
					/>
				))}
			</div>

			{/* DARK OVERLAY */}
			<div className="trade-hero__overlay" />

			{/* CONTENT */}
			<div
				className="
                    trade-hero__inner
                    min-h-[650px]
                    max-xl:min-h-[620px]
                    max-lg:min-h-[590px]
                    max-md:min-h-[560px]
                    max-sm:min-h-[520px]
                "
			>
				<div
					className="
                        trade-hero__content
                        max-w-[620px]
                        max-xl:max-w-[570px]
                        max-lg:max-w-[520px]
                        max-md:max-w-full
                    "
				>
					<span
						className="
                            trade-hero__eyebrow
                            max-md:text-xs
                        "
					>
						global trade
					</span>

					<h1
						className="
                            text-[68px]
                            max-xl:text-[60px]
                            max-lg:text-[52px]
                            max-md:text-[44px]
                            max-sm:text-[38px]
                            max-[420px]:text-[34px]
                        "
					>
						CONNECTING KOREA TO
						<br />
						GLOBAL MARKETS
					</h1>

					<p
						className="
                            trade-hero__description
                            max-lg:text-base
                            max-md:text-[15px]
                            max-sm:text-sm
                        "
					>
						WooJin Global connects trusted Korean products with international markets through reliable
						sourcing, export support, and global distribution partnerships.
						<br />
					</p>

					<Link
						to="/products"
						className="
                            trade-hero__button
                            max-md:min-h-12
                            max-md:px-5
                            max-sm:w-full
                            max-sm:max-w-[240px]
                        "
					>
						<span>Explore Our Trade Services</span>

						<ArrowRight size={18} />
					</Link>
				</div>
			</div>

			{/* SLIDER DOTS */}
			<div className="trade-hero__dots">
				{heroSlides.map((slide, index) => (
					<button
						key={slide.id}
						type="button"
						aria-label={`Go to slide ${index + 1}`}
						className={`trade-hero__dot ${activeSlide === index ? "trade-hero__dot--active" : ""}`}
						onClick={() => setActiveSlide(index)}
					/>
				))}
			</div>
		</section>
	);
}
