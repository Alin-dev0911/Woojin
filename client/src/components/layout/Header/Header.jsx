import { useState } from "react";
import { NavLink } from "react-router-dom";
import { HiOutlineMenuAlt3, HiOutlineX } from "react-icons/hi";

const navigation = [
	{ label: "Home", path: "/" },
	{ label: "About Us", path: "/about" },
	{ label: "Beauty", path: "/beauty" },
	{ label: "Medical & Service", path: "/medical-service" },
	{ label: "Trade", path: "/trade" },
	{ label: "News", path: "/news" },
	{ label: "Contact", path: "/contact" },
];

export default function Header() {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<header className="fixed inset-x-0 top-0 z-50 border-b border-[#c6a14f]/10 bg-[#030303]/90 backdrop-blur-xl">
			<div className="mx-auto flex min-h-[78px] w-[calc(100%-30px)] max-w-[1240px] items-center justify-between md:w-[calc(100%-48px)]">
				<NavLink to="/" className="flex shrink-0 items-center" onClick={() => setIsOpen(false)}>
					<img
						src="/logo.png"
						alt="WooJin Global"
						className="h-auto w-[170px] object-contain sm:w-[150px] lg:w-[150px]"
					/>
				</NavLink>

				<button
					type="button"
					className="text-3xl text-white lg:hidden"
					aria-label={isOpen ? "Đóng menu" : "Mở menu"}
					onClick={() => setIsOpen((current) => !current)}
				>
					{isOpen ? <HiOutlineX /> : <HiOutlineMenuAlt3 />}
				</button>

				<nav
					className={`
            absolute left-0 right-0 top-[78px] flex-col
            border-b border-[#c6a14f]/30 bg-[#050505]/98
            px-6 pb-6
            lg:static lg:flex lg:flex-row lg:items-center lg:gap-9
            lg:border-0 lg:bg-transparent lg:p-0
            ${isOpen ? "flex" : "hidden lg:flex"}
          `}
				>
					{navigation.map((item) => (
						<NavLink
							key={item.path}
							to={item.path}
							end={item.path === "/"}
							onClick={() => setIsOpen(false)}
							className={({ isActive }) =>
								[
									"border-b border-white/10 py-4 text-sm transition-colors",
									"lg:border-0 lg:py-7",
									isActive ? "text-[#e3c983]" : "text-white/70 hover:text-white",
								].join(" ")
							}
						>
							{item.label}
						</NavLink>
					))}
				</nav>
			</div>
		</header>
	);
}
