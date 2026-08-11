import { Link } from "react-router-dom";
import { HiArrowRight, HiOutlineGlobeAlt, HiOutlineHeart, HiOutlineShoppingBag } from "react-icons/hi";

import heroImage from "../../../assets/images/hero.png";
import "./Hero.css";
const divisions = [
	{
		id: "beauty",
		icon: HiOutlineHeart,
		title: "WooJin Beauty Division",
		description:
			"From concept to market-ready K-beauty brands. OEM/ODM, private label, branding, product shooting and global distribution.",
		linkText: "Explore Beauty",
		path: "/beauty",
	},
	{
		id: "medical",
		icon: HiOutlineGlobeAlt,
		title: "WooJin Medical & Lifestyle",
		description:
			"Premium Korean medical and aesthetic network. Hospital connections, legal and tax consulting, doctor training and interpretation services.",
		linkText: "Explore Services",
		path: "/medical-service",
	},
	{
		id: "trade",
		icon: HiOutlineShoppingBag,
		title: "WooJin Trade & Logistics",
		description:
			"Export and import of Korean products with full support, documentation, compliance and end-to-end logistics solutions.",
		linkText: "Explore Trade",
		path: "/trade",
	},
];

export default function Hero() {
	return (
		<div className="overflow-hidden bg-[#030303]">
			<section className="relative min-h-screen overflow-hidden bg-black pt-[82px]">
				<div className="mx-auto grid min-h-[calc(100vh-82px)] w-full grid-cols-1 items-center lg:grid-cols-[46%_54%]">
					{/* Nội dung bên trái */}
					<div className="relative z-20 px-[15px] py-16 sm:px-8 md:px-12 lg:pl-[max(32px,calc((100vw-1280px)/2))] lg:pr-8">
						<div className="max-w-[600px]">
							<div className="mb-7 flex flex-wrap items-center gap-3 text-[11px] text-[#e3c983] sm:text-[13px]">
								<span>From Korea to Global - Total Business Solution</span>
								<span className="h-px w-16 bg-gradient-to-r from-[#c6a14f] to-transparent sm:w-28" />
							</div>

							<h1 className="text-[46px] font-bold leading-[1.02] tracking-[-0.045em] text-[#f5f2ea] sm:text-6xl lg:text-[72px] xl:text-[80px]">
								Global Solutions
								<br />
								Powered by Korea
							</h1>

							<p className="mt-8 max-w-[560px] text-[15px] leading-7 text-[#b9b5ad] sm:text-base">
								We deliver integrated solutions across beauty, medical and trade — powered by Korean
								expertise and global reach.
							</p>

							<div className="mt-9 flex flex-col gap-3 sm:flex-row">
								<Link
									to="/beauty"
									className="flex min-h-12 min-w-[150px] items-center justify-center rounded border border-[#c6a14f] px-6 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#c6a14f] hover:text-black"
								>
									View Services
								</Link>

								<Link
									to="/contact"
									className="btn-gold flex min-h-12 min-w-[158px] items-center justify-center rounded-md px-6 text-sm font-semibold !text-[#222]"
								>
									Book a Consult
								</Link>
							</div>
						</div>
					</div>

					{/* Ảnh bên phải */}
					<div className="relative min-h-[420px] w-full self-stretch lg:min-h-[calc(100vh-82px)]">
						{/* Vùng chuyển tiếp mờ giữa nền đen và ảnh */}
						<div className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-[28%] bg-gradient-to-r from-black via-black/75 to-transparent lg:block" />

						{/* Mờ nhẹ ở đáy để ảnh hòa vào section */}
						<div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-32 bg-gradient-to-t from-black via-black/35 to-transparent" />

						<img
							src={heroImage}
							alt="WooJin Global beauty and medical products"
							className="absolute inset-0 h-full w-full object-contain object-center lg:object-right"
						/>
					</div>
				</div>
			</section>

			<section className="relative z-20 pb-20 lg:pb-24">
				<div className="mx-auto w-[calc(100%-30px)] max-w-[1240px] md:w-[calc(100%-48px)]">
					<div className="grid grid-cols-1 overflow-hidden rounded-xl border border-[#c6a14f]/40 bg-[#030303] lg:grid-cols-3">
						{divisions.map((division, index) => {
							const Icon = division.icon;

							return (
								<article
									key={division.id}
									className={`
                    group min-h-[260px] p-7 transition
                    hover:bg-[#c6a14f]/[0.06]
                    lg:p-10
                    ${index < divisions.length - 1 ? "border-b border-[#c6a14f]/40 lg:border-r lg:border-b-0" : ""}
                  `}
								>
									<Icon className="mb-7 text-3xl text-[#c6a14f]" />

									<h2 className="text-lg font-semibold text-[#f5f2ea]">{division.title}</h2>

									<p className="mt-4 min-h-0 text-sm leading-6 text-[#aaa59c] lg:min-h-28">
										{division.description}
									</p>

									<Link
										to={division.path}
										className="mt-6 inline-flex items-center gap-2 text-sm text-[#c6a14f]"
									>
										{division.linkText}

										<HiArrowRight className="transition-transform group-hover:translate-x-1" />
									</Link>
								</article>
							);
						})}
					</div>
				</div>
			</section>
		</div>
	);
}
