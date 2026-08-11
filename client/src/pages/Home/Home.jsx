import Hero from "../../components/Home/Hero/Hero";
import BeautySolutions from "../../components/Home/BeautySolutions/BeautySolutions";
import MedicalSolutions from "../../components/Home/MedicalSolutions/MedicalSolutions";
import TradeLogistics from "../../components/Home/TradeLogistics/TradeLogistics";
import GlobalMarket from "../../components/Home/GlobalMarket/GlobalMarket";
import Partners from "../../components/Home/Partners/Partners";
import WhyWoojin from "../../components/Home/WhyWoojin/WhyWoojin";
import NewsEvents from "../../components/Home/New/NewsEvents";
import ContactSection from "../../components/Home/Contact/ContactSection";
export default function Home() {
	return (
		<main>
			<Hero />
			<BeautySolutions />
			<MedicalSolutions />
			<TradeLogistics />
			<GlobalMarket />
			<Partners />
			<WhyWoojin />
			<NewsEvents />
			<ContactSection />
		</main>
	);
}
