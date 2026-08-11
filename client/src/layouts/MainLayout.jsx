import { Outlet } from "react-router-dom";

import Header from "../components/layout/Header/Header";
import Footer from "../components/layout/Footer/Footer";

export default function MainLayout() {
	return (
		<div className="min-h-screen bg-[#030303] text-[#f5f2ea]">
			<Header />

			<main className="min-h-screen">
				<Outlet />
			</main>

			<Footer />
		</div>
	);
}
