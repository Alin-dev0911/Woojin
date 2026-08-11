import AboutHero from "../../components/About/AboutHero/AboutHero";
import WhoWeAre from "../../components/About/WhoWeAre/WhoWeAre";
import AboutBeauty from "../../components/About/AboutBeauty/AboutBeauty";
import BusinessAreas from "../../components/About/BusinessAreas/BusinessAreas";
import ClientFeedback from "../../components/About/ClientFeedback/ClientFeedback";
import VisitOurOffice from "../../components/About/VisitOurOffice/VisitOurOffice";
import "./About.css";

export default function About() {
	return (
		<main className="about-page">
			<AboutHero />
            <WhoWeAre />
            <AboutBeauty />
            <BusinessAreas />
			<ClientFeedback />
			<VisitOurOffice />
		</main>
	);
}
