import { ArrowRight } from "lucide-react";

import { useEffect, useState } from "react";

import { Link } from "react-router-dom";
import img1 from "../../../assets/images/Beauty/beauty-hero-1.jpg";
import img2 from "../../../assets/images/Beauty/beauty-hero-2.jpg";
import img3 from "../../../assets/images/Beauty/beauty-hero-3.jpg";
import img4 from "../../../assets/images/Beauty/beauty-hero-4.jpg";

import "./BeautyHero.css";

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

export default function BeautyHero() {
	const [activeSlide, setActiveSlide] = useState(0);

	useEffect(() => {
		const interval = setInterval(() => {
			setActiveSlide((current) => (current === heroSlides.length - 1 ? 0 : current + 1));
		}, 5000);

		return () => clearInterval(interval);
	}, []);

	return (
		<section className="beauty-hero">
			{/* BACKGROUND SLIDER */}
			<div className="beauty-hero__slides">
				{heroSlides.map((slide, index) => (
					<div
						key={slide.id}
						className={`beauty-hero__slide ${activeSlide === index ? "beauty-hero__slide--active" : ""}`}
						style={{
							backgroundImage: `url(${slide.image})`,
						}}
					/>
				))}
			</div>

			{/* DARK OVERLAY */}
			<div className="beauty-hero__overlay" />

			{/* CONTENT */}
			<div
				className="
					beauty-hero__inner
					min-h-[650px]
					max-xl:min-h-[620px]
					max-lg:min-h-[590px]
					max-md:min-h-[560px]
					max-sm:min-h-[520px]
				"
			>
				<div
					className="
						beauty-hero__content
						max-w-[620px]
						max-xl:max-w-[570px]
						max-lg:max-w-[520px]
						max-md:max-w-full
					"
				>
					<span
						className="
							beauty-hero__eyebrow
							max-md:text-xs
						"
					>
						BEAUTY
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
						Beauty Beyond
						<br />
						Standards
					</h1>

					<p
						className="
							beauty-hero__description
							max-lg:text-base
							max-md:text-[15px]
							max-sm:text-sm
						"
					>
						We deliver premium beauty solutions that combine innovation, safety, and effectiveness.
						<br />
						Our carefully selected products and brands help people look and feel their best, every day.
					</p>

					<Link
						to="/products"
						className="
							beauty-hero__button
							max-md:min-h-12
							max-md:px-5
							max-sm:w-full
							max-sm:max-w-[240px]
						"
					>
						<span>Explore Our Brands</span>

						<ArrowRight size={18} />
					</Link>
				</div>
			</div>

			{/* SLIDER DOTS */}
			<div className="beauty-hero__dots">
				{heroSlides.map((slide, index) => (
					<button
						key={slide.id}
						type="button"
						aria-label={`Go to slide ${index + 1}`}
						className={`beauty-hero__dot ${activeSlide === index ? "beauty-hero__dot--active" : ""}`}
						onClick={() => setActiveSlide(index)}
					/>
				))}
			</div>
		</section>
	);
}
