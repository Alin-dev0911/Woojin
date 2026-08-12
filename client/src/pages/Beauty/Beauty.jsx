import BeautyHero from "../../components/Beauty/BeautyHero/BeautyHero";
import BeautyCommitment from "../../components/Beauty/BeautyCommitment/BeautyCommitment";
import BeautyProducts from "../../components/Beauty/BeautyProducts/BeautyProducts";
import BeautyAllProducts from "../../components/Beauty/BeautyAllProducts/BeautyAllProducts";
import BeautyCTA from "../../components/Beauty/BeautyCTA/BeautyCTA";

import "./Beauty.css";

export default function Beauty() {
	return (
		<main className="beauty-page">
			<BeautyHero />

			<BeautyCommitment />

			<BeautyProducts />

			<BeautyAllProducts />

			<BeautyCTA />
		</main>
	);
}
