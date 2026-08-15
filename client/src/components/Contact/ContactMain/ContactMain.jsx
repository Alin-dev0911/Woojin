import { useState } from "react";

import { createContactApi } from "../../../api/contactApi.js";

import "./ContactMain.css";

import contactBackground from "../../../assets/images/contact/contact-bg.jpg";
import ownerImage from "../../../assets/images/contact/owner.png";
import companyLogo from "/logo.png";

const initialForm = {
	fullName: "",
	company: "",
	email: "",
	phone: "",
	country: "",
	service: "",
	message: "",
};

export default function ContactMain() {
	const [formData, setFormData] = useState(initialForm);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");
	const [success, setSuccess] = useState("");

	const handleChange = (event) => {
		const { name, value } = event.target;

		setFormData((current) => ({
			...current,
			[name]: value,
		}));

		if (error) {
			setError("");
		}

		if (success) {
			setSuccess("");
		}
	};

	const handleSubmit = async (event) => {
		event.preventDefault();

		try {
			setLoading(true);
			setError("");
			setSuccess("");

			await createContactApi({
				fullName: formData.fullName.trim(),
				company: formData.company.trim(),
				email: formData.email.trim(),
				phone: formData.phone.trim(),
				country: formData.country.trim(),
				service: formData.service,
				message: formData.message.trim(),
			});

			setSuccess("Your message has been sent successfully. Our team will contact you soon.");

			setFormData(initialForm);
		} catch (requestError) {
			console.error("Contact request error:", requestError);

			setError(requestError.response?.data?.message || "Unable to send your message. Please try again.");
		} finally {
			setLoading(false);
		}
	};

	return (
		<section
			className="contact-main"
			style={{
				backgroundImage: `url(${contactBackground})`,
			}}
		>
			<div className="contact-main__overlay" />

			<div className="contact-main__container">
				<div className="contact-main__intro">
					<span>CONTACT</span>

					<h1>Let’s Work Together</h1>

					<p>We would love to hear about your project, business opportunity, or global partnership.</p>
				</div>

				<div className="contact-main__panel">
					<div className="contact-form-area">
						<div className="contact-form-area__heading">
							<span>GET IN TOUCH</span>

							<h2>Tell Us About Your Project</h2>

							<p>Complete the form below and our team will contact you as soon as possible.</p>
						</div>

						<form className="contact-form" onSubmit={handleSubmit}>
							<div className="contact-form__grid">
								<div className="contact-field">
									<label htmlFor="fullName">Full name</label>

									<input
										id="fullName"
										name="fullName"
										type="text"
										value={formData.fullName}
										onChange={handleChange}
										placeholder="Your name"
										autoComplete="name"
										required
									/>
								</div>

								<div className="contact-field">
									<label htmlFor="company">
										Company name
										<span> (Optional)</span>
									</label>

									<input
										id="company"
										name="company"
										type="text"
										value={formData.company}
										onChange={handleChange}
										placeholder="Your company"
										autoComplete="organization"
									/>
								</div>

								<div className="contact-field">
									<label htmlFor="email">Email address</label>

									<input
										id="email"
										name="email"
										type="email"
										value={formData.email}
										onChange={handleChange}
										placeholder="name@email.com"
										autoComplete="email"
										required
									/>
								</div>

								<div className="contact-field">
									<label htmlFor="phone">
										Phone number
										<span> (Optional)</span>
									</label>

									<input
										id="phone"
										name="phone"
										type="tel"
										value={formData.phone}
										onChange={handleChange}
										placeholder="+82 10-0000-0000"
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
									<label htmlFor="service">Interested service</label>

									<select
										id="service"
										name="service"
										value={formData.service}
										onChange={handleChange}
										required
									>
										<option value="" disabled>
											Select a service
										</option>

										<option value="BEAUTY">Beauty</option>

										<option value="MEDICAL">Medical</option>

										<option value="TRADE">Global Trade</option>

										<option value="OTHER">Other</option>
									</select>
								</div>
							</div>

							<div className="contact-field contact-field--full">
								<label htmlFor="message">Message</label>

								<textarea
									id="message"
									name="message"
									rows="6"
									value={formData.message}
									onChange={handleChange}
									placeholder="Tell us about your project, business opportunity, or inquiry..."
									required
								/>
							</div>

							{error && <div className="contact-form__message contact-form__message--error">{error}</div>}

							{success && (
								<div className="contact-form__message contact-form__message--success">{success}</div>
							)}

							<button className="contact-form__submit" type="submit" disabled={loading}>
								{loading ? "Sending..." : "Send Message"}
							</button>
						</form>
					</div>

					<aside className="contact-sidebar">
						<div className="contact-owner">
							<img src={ownerImage} alt="Woojin Global representative" />

							<div className="contact-owner__content">
								<span>CEO</span>

								<h3>Justin Kim CEO</h3>

								<p>For partnerships, distribution, consulting and international business inquiries.</p>

								<a href="mailto:justin@woojin-global.co.kr">justin@woojin-global.co.kr</a>
							</div>
						</div>

						<div className="contact-company">
							<span>COMPANY INFORMATION</span>

							<h3>Woojin Global</h3>

							<ul>
								<li>
									<strong>Address</strong>

									<p>
										2nd Floor, 44 Gangnam-daero 97-gil,
										<br />
										Seocho-gu, Seoul, Republic of Korea
									</p>
								</li>

								<li>
									<strong>Email</strong>

									<a href="mailto:justin@woojin-global.co.kr">justin@woojin-global.co.kr</a>
								</li>

								<li>
									<strong>Phone</strong>

									<a href="tel:+821030921709">010-3092-1709</a>
								</li>

								<li>
									<strong>Business hours</strong>

									<p>Monday – Friday, 09:00 – 18:00</p>
								</li>
							</ul>

							<a
								className="contact-company__map"
								href="https://www.google.com/maps?q=37.51438956899631,127.01729167982006"
								target="_blank"
								rel="noopener noreferrer"
							>
								View on Google Maps
							</a>
						</div>
					</aside>
				</div>
			</div>
		</section>
	);
}
