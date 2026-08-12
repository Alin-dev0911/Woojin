import { X } from "lucide-react";
import { useEffect, useState } from "react";

import { createUser, updateUser } from "../../../api/userApi";

import "./UserFormModal.css";

const createEmptyPermissions = () => ({
	products: {
		view: false,
		create: false,
		update: false,
		delete: false,
	},

	categories: {
		view: false,
		create: false,
		update: false,
		delete: false,
	},

	posts: {
		view: false,
		create: false,
		update: false,
		delete: false,
	},

	feedbacks: {
		view: false,
		create: false,
		update: false,
		delete: false,
	},

	home: {
		view: false,
		update: false,
	},

	about: {
		view: false,
		update: false,
	},

	contacts: {
		view: false,
		create: false,
		update: false,
		delete: false,
	},

	users: {
		view: false,
		create: false,
		update: false,
		delete: false,
	},

	analytics: {
		view: false,
	},
});

const createDefaultForm = () => ({
	fullName: "",
	username: "",
	email: "",
	password: "",
	phone: "",
	position: "",
	department: "",
	isActive: true,

	permissions: createEmptyPermissions(),
});

const permissionModules = ["products", "categories", "posts", "feedbacks", "contacts"];

export default function UserFormModal({ user, onClose, onSaved }) {
	const isEdit = Boolean(user);

	const [form, setForm] = useState(createDefaultForm());

	const [saving, setSaving] = useState(false);
	const [error, setError] = useState("");

	useEffect(() => {
		if (!user) {
			setForm(createDefaultForm());
			return;
		}

		const emptyPermissions = createEmptyPermissions();

		setForm({
			fullName: user.fullName || "",
			username: user.username || "",
			email: user.email || "",
			password: "",
			phone: user.phone || "",
			position: user.position || "",
			department: user.department || "",
			isActive: user.isActive ?? true,

			permissions: {
				products: {
					...emptyPermissions.products,
					...user.permissions?.products,
				},

				categories: {
					...emptyPermissions.categories,
					...user.permissions?.categories,
				},

				posts: {
					...emptyPermissions.posts,
					...user.permissions?.posts,
				},

				feedbacks: {
					...emptyPermissions.feedbacks,
					...user.permissions?.feedbacks,
				},

				home: {
					...emptyPermissions.home,
					...user.permissions?.home,
				},

				about: {
					...emptyPermissions.about,
					...user.permissions?.about,
				},

				contacts: {
					...emptyPermissions.contacts,
					...user.permissions?.contacts,
				},

				users: {
					...emptyPermissions.users,
					...user.permissions?.users,
				},

				analytics: {
					...emptyPermissions.analytics,
					...user.permissions?.analytics,
				},
			},
		});
	}, [user]);

	const handleChange = (event) => {
		const { name, value, type, checked } = event.target;

		setForm((current) => ({
			...current,

			[name]: type === "checkbox" ? checked : value,
		}));
	};

	const handlePermissionChange = (module, action, checked) => {
		setForm((current) => ({
			...current,

			permissions: {
				...current.permissions,

				[module]: {
					...current.permissions[module],

					[action]: checked,
				},
			},
		}));
	};

	const handleSubmit = async (event) => {
		event.preventDefault();

		try {
			setSaving(true);
			setError("");

			if (isEdit) {
				await updateUser(user.id, {
					fullName: form.fullName,
					username: form.username,
					email: form.email,
					phone: form.phone,
					position: form.position,
					department: form.department,
					isActive: form.isActive,
					permissions: form.permissions,
				});
			} else {
				await createUser({
					fullName: form.fullName,
					username: form.username,
					email: form.email,
					password: form.password,
					phone: form.phone,
					position: form.position,
					department: form.department,
					permissions: form.permissions,
				});
			}

			if (onSaved) {
				await onSaved();
			}

			onClose();
		} catch (error) {
			console.error("Failed to save user:", error);

			setError(error.response?.data?.message || "Failed to save user.");
		} finally {
			setSaving(false);
		}
	};

	return (
		<div className="user-form-overlay">
			<div className="user-form-modal">
				<div className="user-form-header">
					<div>
						<span className="user-form-eyebrow">USER MANAGEMENT</span>

						<h2>{isEdit ? "Edit user" : "Add user"}</h2>
					</div>

					<button type="button" className="user-form-close" onClick={onClose} disabled={saving}>
						<X size={20} />
					</button>
				</div>

				<form onSubmit={handleSubmit}>
					<div className="user-form-body">
						<div className="user-form-grid">
							<div className="user-form-field">
								<label>Full name</label>

								<input
									name="fullName"
									value={form.fullName}
									onChange={handleChange}
									required
									placeholder="Enter full name"
								/>
							</div>

							<div className="user-form-field">
								<label>Username</label>

								<input
									name="username"
									value={form.username}
									onChange={handleChange}
									required
									placeholder="Enter username"
								/>
							</div>

							<div className="user-form-field">
								<label>Email</label>

								<input
									type="email"
									name="email"
									value={form.email}
									onChange={handleChange}
									required
									placeholder="Enter email"
								/>
							</div>

							{!isEdit && (
								<div className="user-form-field">
									<label>Password</label>

									<input
										type="password"
										name="password"
										value={form.password}
										onChange={handleChange}
										required
										minLength={8}
										placeholder="Minimum 8 characters"
									/>
								</div>
							)}

							<div className="user-form-field">
								<label>Phone</label>

								<input
									name="phone"
									value={form.phone}
									onChange={handleChange}
									placeholder="Enter phone"
								/>
							</div>

							<div className="user-form-field">
								<label>Position</label>

								<input
									name="position"
									value={form.position}
									onChange={handleChange}
									placeholder="Enter position"
								/>
							</div>

							<div className="user-form-field">
								<label>Department</label>

								<input
									name="department"
									value={form.department}
									onChange={handleChange}
									placeholder="Enter department"
								/>
							</div>

							{isEdit && (
								<div className="user-form-field user-form-checkbox-field">
									<label>Account status</label>

									<label className="user-form-checkbox">
										<input
											type="checkbox"
											name="isActive"
											checked={form.isActive}
											onChange={handleChange}
										/>

										<span>Active account</span>
									</label>
								</div>
							)}
						</div>

						<div className="user-permissions">
							<div className="user-permissions-heading">
								<div>
									<h3>Permissions</h3>

									<p>Choose what this staff account can access and manage.</p>
								</div>
							</div>

							<div className="permission-table-wrapper">
								<table className="permission-table">
									<thead>
										<tr>
											<th>MODULE</th>

											<th>VIEW</th>

											<th>CREATE</th>

											<th>UPDATE</th>

											<th>DELETE</th>
										</tr>
									</thead>

									<tbody>
										{permissionModules.map((module) => (
											<tr key={module}>
												<td>
													<strong>{module.charAt(0).toUpperCase() + module.slice(1)}</strong>
												</td>

												{["view", "create", "update", "delete"].map((action) => (
													<td key={action}>
														<input
															type="checkbox"
															checked={form.permissions?.[module]?.[action] || false}
															onChange={(event) =>
																handlePermissionChange(
																	module,
																	action,
																	event.target.checked,
																)
															}
														/>
													</td>
												))}
											</tr>
										))}

										{["home", "about"].map((module) => (
											<tr key={module}>
												<td>
													<strong>{module.charAt(0).toUpperCase() + module.slice(1)}</strong>
												</td>

												<td>
													<input
														type="checkbox"
														checked={form.permissions?.[module]?.view || false}
														onChange={(event) =>
															handlePermissionChange(module, "view", event.target.checked)
														}
													/>
												</td>

												<td>—</td>

												<td>
													<input
														type="checkbox"
														checked={form.permissions?.[module]?.update || false}
														onChange={(event) =>
															handlePermissionChange(
																module,
																"update",
																event.target.checked,
															)
														}
													/>
												</td>

												<td>—</td>
											</tr>
										))}

										<tr>
											<td>
												<strong>Analytics</strong>
											</td>

											<td>
												<input
													type="checkbox"
													checked={form.permissions?.analytics?.view || false}
													onChange={(event) =>
														handlePermissionChange(
															"analytics",
															"view",
															event.target.checked,
														)
													}
												/>
											</td>

											<td>—</td>
											<td>—</td>
											<td>—</td>
										</tr>
									</tbody>
								</table>
							</div>
						</div>

						{error && <div className="user-form-error">{error}</div>}
					</div>

					<div className="user-form-footer">
						<button type="button" className="user-form-cancel" onClick={onClose} disabled={saving}>
							Cancel
						</button>

						<button type="submit" className="user-form-save" disabled={saving}>
							{saving ? "Saving..." : isEdit ? "Save changes" : "Create user"}
						</button>
					</div>
				</form>
			</div>
		</div>
	);
}
