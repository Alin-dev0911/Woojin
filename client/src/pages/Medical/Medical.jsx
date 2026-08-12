import MedicalHero from "../../components/Medical/MedicalHero/MedicalHero";
import MedicalCommitment from "../../components/Medical/MedicalCommitment/MedicalCommitment";
import MedicalProducts from "../../components/Medical/MedicalProducts/MedicalProducts";
import MedicalAllProducts from "../../components/Medical/MedicalAllProducts/MedicalAllProducts";
import MedicalCTA from "../../components/Medical/MedicalCTA/MedicalCTA";

import "./Medical.css";

export default function Medical() {
	return (
		<main className="medical-page">
			<MedicalHero />
			<MedicalCommitment />
			<MedicalProducts />
			<MedicalAllProducts />
			<MedicalCTA />
		</main>
	);
}
