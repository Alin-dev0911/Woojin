import "./ContactMain.css";

import contactBackground from "../../../assets/images/contact/contact-bg.jpg";
import ownerImage from "../../../assets/images/contact/owner.png";
import companyLogo from "/logo.png";

export default function ContactMain() {
	const handleSubmit = (event) => {
		event.preventDefault();

		const formData = new FormData(event.currentTarget);
		const data = Object.fromEntries(formData.entries());

		console.log(data);
	};

	return (
		<section
			className="contact-main"
			style={{ backgroundImage: `url(${contactBackground})` }}
		>
			<div className="contact-main__overlay" />

			<div className="contact-main__container">
				<div className="contact-main__intro">

					<span>CONTACT</span>

					<h1>Let’s Work Together</h1>

					<p>
						We would love to hear about your project, business opportunity,
						or global partnership.
					</p>
				</div>

				<div className="contact-main__panel">
					<div className="contact-form-area">
						<div className="contact-form-area__heading">
							<span>GET IN TOUCH</span>
							<h2>Tell Us About Your Project</h2>

							<p>
								Complete the form below and our team will contact you as
								soon as possible.
							</p>
						</div>

						<form
							className="contact-form"
							onSubmit={handleSubmit}
						>
							<div className="contact-form__grid">
								<div className="contact-field">
									<label htmlFor="fullName">Full name</label>

									<input
										id="fullName"
										name="fullName"
										type="text"
										placeholder="Your name"
										required
									/>
								</div>

								<div className="contact-field">
									<label htmlFor="email">Email address</label>

									<input
										id="email"
										name="email"
										type="email"
										placeholder="name@email.com"
										required
									/>
								</div>

								<div className="contact-field">
									<label htmlFor="phone">Phone number</label>

									<input
										id="phone"
										name="phone"
										type="tel"
										placeholder="+82"
									/>
								</div>

								<div className="contact-field">
									<label htmlFor="service">Interested service</label>

									<select
										id="service"
										name="service"
										defaultValue=""
										required
									>
										<option
											value=""
											disabled
										>
											Select a service
										</option>

										<option value="beauty">Beauty</option>
										<option value="medical">Medical</option>
										<option value="trade">Global Trade</option>
										<option value="partnership">Partnership</option>
										<option value="other">Other</option>
									</select>
								</div>
							</div>

							<div className="contact-field contact-field--full">
								<label htmlFor="company">Company name</label>

								<input
									id="company"
									name="company"
									type="text"
									placeholder="Your company"
								/>
							</div>

							<div className="contact-field contact-field--full">
								<label htmlFor="message">Message</label>

								<textarea
									id="message"
									name="message"
									rows="5"
									placeholder="Tell us about your project or opportunity..."
									required
								/>
							</div>

							<button
								className="contact-form__submit"
								type="submit"
							>
								Send Message
							</button>
						</form>
					</div>

					<aside className="contact-sidebar">
						<div className="contact-owner">
							<img
								src={ownerImage}
								alt="Woojin Global representative"
							/>

							<div className="contact-owner__content">
								<span>CEO</span>
								<h3>Justin Kim CEO</h3>
								<p>
									For partnerships, distribution, consulting and
									international business inquiries.
								</p>

								<a href="mailto:contact@woojinglobal.com">
									justin@woojin-global.co.kr
								</a>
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
									<a href="mailto:contact@woojinglobal.com">
									justin@woojin-global.co.kr
									</a>
								</li>

								<li>
									<strong>Phone</strong>
									<a href="tel:+8201030921709">
										010-3092-1709
									</a>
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