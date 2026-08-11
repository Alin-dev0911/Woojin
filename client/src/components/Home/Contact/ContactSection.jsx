import { useState } from "react";
import "./ContactSection.css";

import logoGold from "/logo.png";

const initialForm = {
	fullName: "",
	email: "",
	phone: "",
	service: "",
	message: "",
};

export default function ContactSection() {
	const [formData, setFormData] = useState(initialForm);

	const handleChange = (event) => {
		const { name, value } = event.target;

		setFormData((currentData) => ({
			...currentData,
			[name]: value,
		}));
	};

	const handleClear = () => {
		setFormData(initialForm);
	};

	const handleSubmit = (event) => {
		event.preventDefault();

		console.log("Contact form:", formData);
	};

	return (
		<section className="contact-section">
			<div className="contact-container">
				<div
					className="
						contact-header
						grid grid-cols-1
						md:grid-cols-[1fr_auto]
					"
				>
					<div className="contact-heading">
						<h2>Contact</h2>

						<p className="contact-intro">
							Please leave your information, and we will contact you as soon as possible.
						</p>

						<div className="contactSection-company">
							<p>
								<span>Email:</span>{" "}
								<a href="mailto:justin@woojin-global.co.kr">justin@woojin-global.co.kr</a>
							</p>

							<p>
								<span>Phone:</span> <a href="tel:+8230921709">010-3029-1709</a>
							</p>

							<p>
								<span>Add:</span> 2nd floor, 44, Gangnam-daero 97-gil, Seocho-gu, Seoul, Republic of
								Korea
							</p>
						</div>
					</div>

					<div className="contact-logo-wrap">
						<img src={logoGold} alt="Woojin Global" className="contact-logo" />
					</div>
				</div>

				<form className="contact-form" onSubmit={handleSubmit}>
					<div
						className="
							contact-form-grid
							grid grid-cols-1
							md:grid-cols-2
						"
					>
						<div className="contact-field">
							<label htmlFor="fullName">Full Name</label>

							<input
								id="fullName"
								name="fullName"
								type="text"
								value={formData.fullName}
								onChange={handleChange}
								placeholder="e.g., Amina R."
								autoComplete="name"
								required
							/>
						</div>

						<div className="contact-field">
							<label htmlFor="email">Email</label>

							<input
								id="email"
								name="email"
								type="email"
								value={formData.email}
								onChange={handleChange}
								placeholder="e.g., name@email.com"
								autoComplete="email"
								required
							/>
						</div>

						<div className="contact-field">
							<label htmlFor="phone">Phone</label>

							<input
								id="phone"
								name="phone"
								type="tel"
								value={formData.phone}
								onChange={handleChange}
								placeholder="e.g., 010-3029-1709"
								autoComplete="tel"
							/>
						</div>

						<div className="contact-field">
							<label htmlFor="service">Services requiring</label>

							<input
								id="service"
								name="service"
								type="text"
								value={formData.service}
								onChange={handleChange}
								placeholder="e.g., Beauty"
							/>
						</div>
					</div>

					<div className="contact-field contact-message-field">
						<label htmlFor="message">Message</label>

						<textarea
							id="message"
							name="message"
							value={formData.message}
							onChange={handleChange}
							placeholder="Please tell us about your request."
							rows="7"
							required
						/>
					</div>

					<div className="contact-actions">
						<button type="button" className="contact-button contact-button-clear" onClick={handleClear}>
							Clear
						</button>

						<button type="submit" className="contact-button contact-button-submit">
							Submit Request
						</button>
					</div>
				</form>
			</div>
		</section>
	);
}
