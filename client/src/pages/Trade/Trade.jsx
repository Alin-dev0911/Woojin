import TradeHero from "../../components/Trade/TradelHero/TradeHero";
import TradeCommitment from "../../components/Trade/TradeCommitment/TradeCommitment";
import TradeProducts from "../../components/Trade/TradeProducts/TradeProducts";
import TradeAllProducts from "../../components/Trade/TradeNews/TradeNews";
import TradeCTA from "../../components/Trade/TradeCTA/TradeCTA";

import "./Trade.css";

export default function Trade() {
	return (
		<main className="Trade-page">
			<TradeHero />
			<TradeCommitment />
			<TradeProducts />
			<TradeAllProducts />
			<TradeCTA />
		</main>
	);
}
