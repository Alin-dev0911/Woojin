import {
	Eye,
	EyeOff,
	LockKeyhole,
	UserRound,
} from "lucide-react";
import { useState } from "react";
import {
	Navigate,
	useNavigate,
} from "react-router-dom";

import { loginApi } from "../../api/authApi.js";

import {
	getAccessToken,
	setAccessToken,
	setStoredUser,
} from "../../utils/authStorage.js";

import "./Login.css";

export default function Login() {
	const navigate = useNavigate();

	const [formData, setFormData] =
		useState({
			username: "",
			password: "",
		});

	const [showPassword, setShowPassword] =
		useState(false);

	const [isSubmitting, setIsSubmitting] =
		useState(false);

	const [error, setError] = useState("");

	if (getAccessToken()) {
		return (
			<Navigate
				to="/dashboard"
				replace
			/>
		);
	}

	const handleChange = (event) => {
		const { name, value } = event.target;

		setFormData((current) => ({
			...current,
			[name]: value,
		}));
	};

	const handleSubmit = async (event) => {
		event.preventDefault();

		setError("");
		setIsSubmitting(true);

		try {
			const response =
				await loginApi(formData);

			const accessToken =
				response?.data?.accessToken;

			const user =
				response?.data?.user;

			if (!accessToken || !user) {
				throw new Error(
					"Invalid login response.",
				);
			}

			setAccessToken(accessToken);
			setStoredUser(user);

			navigate("/dashboard", {
				replace: true,
			});
		} catch (requestError) {
			setError(
				requestError.response?.data
					?.message ||
					requestError.message ||
					"Login failed.",
			);
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<main className="login-page">
			<div className="login-page__container">
				<div className="login-card">
					<section className="login-card__branding hidden lg:flex">
						<div>
							<p className="login-card__eyebrow">
								WooJin Global
							</p>

							<h1 className="login-card__headline">
								Manage WooJin from one
								secure workspace.
							</h1>

							<p className="login-card__description">
								Manage products, categories,
								news, contacts and staff from
								the administration system.
							</p>
						</div>

						<p className="login-card__tagline">
							From Korea to Global
						</p>
					</section>

					<section className="login-card__form-section">
						<div className="login-form">
							<p className="login-form__eyebrow">
								Administration
							</p>

							<h2 className="login-form__title">
								Welcome back
							</h2>

							<p className="login-form__description">
								Sign in with your WooJin
								account.
							</p>

							<form
								onSubmit={handleSubmit}
								className="login-form__fields"
							>
								<div>
									<label
										className="login-form__label"
										htmlFor="username"
									>
										Username
									</label>

									<div className="login-form__input-wrapper">
										<UserRound size={18} />

										<input
											id="username"
											name="username"
											value={
												formData.username
											}
											onChange={handleChange}
											placeholder="woojin_admin"
											autoComplete="username"
											required
										/>
									</div>
								</div>

								<div>
									<label
										className="login-form__label"
										htmlFor="password"
									>
										Password
									</label>

									<div className="login-form__input-wrapper">
										<LockKeyhole size={18} />

										<input
											id="password"
											name="password"
											type={
												showPassword
													? "text"
													: "password"
											}
											value={
												formData.password
											}
											onChange={handleChange}
											placeholder="Enter password"
											autoComplete="current-password"
											required
										/>

										<button
											type="button"
											className="login-form__show-password"
											onClick={() =>
												setShowPassword(
													(value) =>
														!value,
												)
											}
										>
											{showPassword ? (
												<EyeOff
													size={18}
												/>
											) : (
												<Eye size={18} />
											)}
										</button>
									</div>
								</div>

								{error && (
									<div className="login-form__error">
										{error}
									</div>
								)}

								<button
									type="submit"
									disabled={isSubmitting}
									className="login-form__submit"
								>
									{isSubmitting
										? "Signing in..."
										: "Sign in"}
								</button>
							</form>
						</div>
					</section>
				</div>
			</div>
		</main>
	);
}