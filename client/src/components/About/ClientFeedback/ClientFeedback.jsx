import "./ClientFeedback.css";
import feedbackImage from "../../../assets/images/about/client-feedback.png";

const reviews = [
	{
		name: "Sarah Kim",
		text: "Professional consultation and attentive service throughout the process.",
	},
	{
		name: "James Lee",
		text: "Very comfortable experience with clear communication and excellent care.",
	},
	{
		name: "Min Ji Park",
		text: "Reliable team and smooth process. Highly recommended.",
	},
	{
		name: "David Choi",
		text: "Fast response and impressive results. Definitely coming back.",
	},
];

export default function ClientFeedback() {
	return (
		<section className="client-feedback">
			<div className="feedback-wrapper">
				<div className="feedback-left">
					<span className="feedback-subtitle">Testimonials</span>

					<h2>Client Feedback</h2>

					<p className="feedback-desc">
						Short testimonials that reinforce trust and show real outcomes.
					</p>

					<div className="feedback-grid">
						{reviews.map((item, index) => (
							<div
								className="feedback-card"
								key={index}
							>
								<div className="feedback-top">
									<div className="avatar">
										{item.name.charAt(0)}
									</div>

									<div>
										<h4>{item.name}</h4>

										<div className="stars">
											★★★★★
										</div>
									</div>
								</div>

								<p>{item.text}</p>

								<div className="feedback-icons">
									💛 🤝
								</div>
							</div>
						))}
					</div>
				</div>

				<div className="feedback-right">
					<img
						src={feedbackImage}
						alt="Client"
					/>
				</div>
			</div>
		</section>
	);
}