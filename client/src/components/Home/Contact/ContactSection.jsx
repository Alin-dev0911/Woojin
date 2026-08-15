import { useState } from "react";

import { createContactApi } from "../../../api/contactApi.js";

import "./ContactSection.css";

import logo from "/logo-2.png";

const initialForm = {
	fullName: "",
	company: "",
	email: "",
	phone: "",
	country: "",
	service: "",
	message: "",
};

export default function ContactSection() {
	const [formData, setFormData] = useState(initialForm);

	const [loading, setLoading] = useState(false);

	const [error, setError] = useState("");

	const [success, setSuccess] = useState("");

	const handleChange = (event) => {
		const { name, value } = event.target;

		setFormData((currentData) => ({
			...currentData,
			[name]: value,
		}));

		if (error) {
			setError("");
		}

		if (success) {
			setSuccess("");
		}
	};

	const handleClear = () => {
		setFormData(initialForm);
		setError("");
		setSuccess("");
	};

	const handleSubmit = async (event) => {
		event.preventDefault();

		try {
			setLoading(true);
			setError("");
			setSuccess("");

			await createContactApi({
				fullName: formData.fullName.trim(),

				email: formData.email.trim(),

				phone: formData.phone.trim(),

				service: formData.service.trim(),

				message: formData.message.trim(),
			});

			setSuccess("Your request has been submitted successfully.");

			setFormData(initialForm);
		} catch (requestError) {
			console.error("Contact request error:", requestError);

			setError(requestError.response?.data?.message || "Unable to submit your request. Please try again.");
		} finally {
			setLoading(false);
		}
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
								<span>Phone:</span> <a href="tel:+821030291709">010-3029-1709</a>
							</p>

							<p>
								<span>Add:</span> 2nd floor, 44, Gangnam-daero 97-gil, Seocho-gu, Seoul, Republic of
								Korea
							</p>
						</div>
					</div>

					<div className="contact-logo-wrap">
						<img src={logo} alt="Woojin Global" className="contact-logo" />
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
							<label htmlFor="company">
								Company
								<span> (Optional)</span>
							</label>

							<input
								id="company"
								name="company"
								type="text"
								value={formData.company}
								onChange={handleChange}
								placeholder="e.g., ABC Trading Co."
								autoComplete="organization"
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
								placeholder="e.g., name@company.com"
								autoComplete="email"
								required
							/>
						</div>

						<div className="contact-field">
							<label htmlFor="phone">
								Phone
								<span> (Optional)</span>
							</label>

							<input
								id="phone"
								name="phone"
								type="tel"
								value={formData.phone}
								onChange={handleChange}
								placeholder="e.g., +82 10-3029-1709"
								autoComplete="tel"
							/>
						</div>

						<div className="contact-field">
							<label htmlFor="country">
								Country
								<span> (Optional)</span>
							</label>

							<input
								id="country"
								name="country"
								type="text"
								value={formData.country}
								onChange={handleChange}
								placeholder="e.g., South Korea"
								autoComplete="country-name"
							/>
						</div>

						<div className="contact-field">
							<label htmlFor="service">Services Requiring</label>

							<select
								id="service"
								name="service"
								value={formData.service}
								onChange={handleChange}
								required
							>
								<option value="">Select a service</option>

								<option value="BEAUTY">Beauty</option>

								<option value="MEDICAL">Medical & Service</option>

								<option value="TRADE">Trade</option>

								<option value="OTHER">Other</option>
							</select>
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

					{error && <div className="contact-form-message contact-form-message--error">{error}</div>}

					{success && <div className="contact-form-message contact-form-message--success">{success}</div>}

					<div className="contact-actions">
						<button
							type="button"
							className="contact-button contact-button-clear"
							onClick={handleClear}
							disabled={loading}
						>
							Clear
						</button>

						<button type="submit" className="contact-button contact-button-submit" disabled={loading}>
							{loading ? "Submitting..." : "Submit Request"}
						</button>
					</div>
				</form>
			</div>
		</section>
	);
}
