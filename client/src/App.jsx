import { Route, Routes } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Beauty from "./pages/Beauty/Beauty";
import Medical from "./pages/Medical/Medical";
import Trade from "./pages/Trade/Trade";
import Contact from "./pages/Contact/Contact";
import News from "./pages/News/News";

export default function App() {
	return (
		<Routes>
			<Route element={<MainLayout />}>
				<Route path="/" element={<Home />} />
				<Route path="/about" element={<About />} />
				<Route path="/beauty" element={<Beauty />} />
				<Route path="/medical-service" element={<Medical />} />
				<Route path="/trade" element={<Trade />} />
				<Route path="/contact" element={<Contact />} />
				<Route path="/beauty" element={<Beauty />} />
				<Route path="/news" element={<News />} />
			</Route>
		</Routes>
	);
}
