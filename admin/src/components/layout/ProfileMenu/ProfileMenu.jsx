import { Camera, Eye, EyeOff, KeyRound, X } from "lucide-react";

import { useRef, useState } from "react";

import { changePasswordApi, updateAvatarApi } from "../../../api/authApi.js";

import "./ProfileMenu.css";

export default function ProfileMenu({ user, onClose, onUserUpdated }) {
	const fileInputRef = useRef(null);

	const [passwordOpen, setPasswordOpen] = useState(false);

	const [avatarLoading, setAvatarLoading] = useState(false);

	const [passwordLoading, setPasswordLoading] = useState(false);

	const [error, setError] = useState("");

	const [success, setSuccess] = useState("");

	const [showCurrentPassword, setShowCurrentPassword] = useState(false);

	const [showNewPassword, setShowNewPassword] = useState(false);

	const [showConfirmPassword, setShowConfirmPassword] = useState(false);

	const [passwordForm, setPasswordForm] = useState({
		currentPassword: "",
		newPassword: "",
		confirmPassword: "",
	});

	const displayName = user?.fullName || user?.username || "WooJin Admin";

	const avatarUrl = user?.avatar?.url || user?.avatar || "";

	const initials = displayName
		.split(" ")
		.filter(Boolean)
		.slice(0, 2)
		.map((word) => word[0])
		.join("")
		.toUpperCase();

	const handleAvatarClick = () => {
		fileInputRef.current?.click();
	};

	const getRequestErrorMessage = (requestError, fallback) => {
		const responseData = requestError.response?.data;

		const errors = responseData?.errors || responseData?.data?.errors;

		if (Array.isArray(errors) && errors.length > 0) {
			const firstError = errors[0];

			if (typeof firstError === "string") {
				return firstError;
			}

			if (firstError?.message) {
				return firstError.message;
			}
		}

		if (responseData?.data?.message) {
			return responseData.data.message;
		}

		if (responseData?.message && responseData.message !== "Validation failed.") {
			return responseData.message;
		}

		return fallback;
	};

	const handleAvatarChange = async (event) => {
		const file = event.target.files?.[0];

		if (!file) {
			return;
		}

		const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

		if (!allowedTypes.includes(file.type)) {
			setError("Please select a JPG, PNG or WEBP image.");

			event.target.value = "";

			return;
		}

		const maxSize = 5 * 1024 * 1024;

		if (file.size > maxSize) {
			setError("Profile image must not exceed 5 MB.");

			event.target.value = "";

			return;
		}

		try {
			setAvatarLoading(true);
			setError("");
			setSuccess("");

			const response = await updateAvatarApi(file);

			const updatedUser = response?.data?.user || response?.user;

			if (updatedUser) {
				onUserUpdated?.(updatedUser);
			}

			setSuccess("Profile image updated successfully.");
		} catch (requestError) {
			console.error("Update avatar error:", requestError);

			setError(getRequestErrorMessage(requestError, "Unable to update profile image."));
		} finally {
			setAvatarLoading(false);

			event.target.value = "";
		}
	};

	const handlePasswordChange = (event) => {
		const { name, value } = event.target;

		setPasswordForm((current) => ({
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

	const validatePassword = () => {
		const { currentPassword, newPassword, confirmPassword } = passwordForm;

		if (!currentPassword) {
			return "Please enter your current password.";
		}

		if (!newPassword) {
			return "Please enter a new password.";
		}

		if (newPassword.length < 8) {
			return "New password must be at least 8 characters long.";
		}

		if (newPassword === currentPassword) {
			return "New password must be different from the current password.";
		}

		if (!confirmPassword) {
			return "Please confirm your new password.";
		}

		if (newPassword !== confirmPassword) {
			return "Confirm password does not match the new password.";
		}

		return "";
	};

	const resetPasswordForm = () => {
		setPasswordForm({
			currentPassword: "",
			newPassword: "",
			confirmPassword: "",
		});

		setShowCurrentPassword(false);
		setShowNewPassword(false);
		setShowConfirmPassword(false);
	};

	const handlePasswordSubmit = async (event) => {
		event.preventDefault();

		setError("");
		setSuccess("");

		const validationError = validatePassword();

		if (validationError) {
			setError(validationError);

			return;
		}

		try {
			setPasswordLoading(true);

			await changePasswordApi({
				currentPassword: passwordForm.currentPassword,

				newPassword: passwordForm.newPassword,

				confirmPassword: passwordForm.confirmPassword,
			});

			resetPasswordForm();

			setPasswordOpen(false);

			setSuccess("Password changed successfully.");
		} catch (requestError) {
			console.error("Change password error:", requestError);

			const status = requestError.response?.status;

			setError(
				getRequestErrorMessage(
					requestError,
					status === 400
						? "Current password is incorrect or the new password is invalid."
						: "Unable to change password.",
				),
			);
		} finally {
			setPasswordLoading(false);
		}
	};

	const handlePasswordToggle = () => {
		setPasswordOpen((current) => {
			const next = !current;

			if (!next) {
				resetPasswordForm();
				setError("");
			}

			return next;
		});

		setSuccess("");
	};

	return (
		<div className="profile-menu">
			<div className="profile-menu__header">
				<div className="profile-menu__avatar">
					{avatarUrl ? <img src={avatarUrl} alt={displayName} /> : <span>{initials}</span>}

					<button
						type="button"
						onClick={handleAvatarClick}
						disabled={avatarLoading}
						aria-label="Change avatar"
					>
						<Camera size={14} />
					</button>
				</div>

				<div>
					<strong>{displayName}</strong>

					<span>{user?.email || user?.username}</span>
				</div>

				<button type="button" className="profile-menu__close" onClick={onClose} aria-label="Close profile menu">
					<X size={17} />
				</button>

				<input
					ref={fileInputRef}
					type="file"
					accept="image/png,image/jpeg,image/webp"
					hidden
					onChange={handleAvatarChange}
				/>
			</div>

			<div className="profile-menu__actions">
				<button type="button" onClick={handleAvatarClick} disabled={avatarLoading}>
					<Camera size={17} />

					<span>{avatarLoading ? "Uploading..." : "Change Avatar"}</span>
				</button>

				<button type="button" onClick={handlePasswordToggle}>
					<KeyRound size={17} />

					<span>{passwordOpen ? "Close Password Form" : "Change Password"}</span>
				</button>
			</div>

			{passwordOpen && (
				<form className="profile-menu__password" onSubmit={handlePasswordSubmit}>
					<label>
						Current password
						<div className="profile-menu__password-input">
							<input
								type={showCurrentPassword ? "text" : "password"}
								name="currentPassword"
								value={passwordForm.currentPassword}
								onChange={handlePasswordChange}
								autoComplete="current-password"
								disabled={passwordLoading}
								required
							/>

							<button
								type="button"
								onClick={() => setShowCurrentPassword((current) => !current)}
								aria-label={showCurrentPassword ? "Hide current password" : "Show current password"}
							>
								{showCurrentPassword ? <EyeOff size={17} /> : <Eye size={17} />}
							</button>
						</div>
					</label>

					<label>
						New password
						<div className="profile-menu__password-input">
							<input
								type={showNewPassword ? "text" : "password"}
								name="newPassword"
								value={passwordForm.newPassword}
								onChange={handlePasswordChange}
								autoComplete="new-password"
								minLength={8}
								disabled={passwordLoading}
								required
							/>

							<button
								type="button"
								onClick={() => setShowNewPassword((current) => !current)}
								aria-label={showNewPassword ? "Hide new password" : "Show new password"}
							>
								{showNewPassword ? <EyeOff size={17} /> : <Eye size={17} />}
							</button>
						</div>
					</label>

					<label>
						Confirm new password
						<div className="profile-menu__password-input">
							<input
								type={showConfirmPassword ? "text" : "password"}
								name="confirmPassword"
								value={passwordForm.confirmPassword}
								onChange={handlePasswordChange}
								autoComplete="new-password"
								minLength={8}
								disabled={passwordLoading}
								required
							/>

							<button
								type="button"
								onClick={() => setShowConfirmPassword((current) => !current)}
								aria-label={
									showConfirmPassword ? "Hide confirmation password" : "Show confirmation password"
								}
							>
								{showConfirmPassword ? <EyeOff size={17} /> : <Eye size={17} />}
							</button>
						</div>
					</label>

					<button type="submit" className="profile-menu__save" disabled={passwordLoading}>
						{passwordLoading ? "Updating..." : "Update Password"}
					</button>
				</form>
			)}

			{error && <div className="profile-menu__error">{error}</div>}

			{success && <div className="profile-menu__success">{success}</div>}
		</div>
	);
}
