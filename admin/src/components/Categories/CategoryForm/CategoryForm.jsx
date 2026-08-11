import { X } from "lucide-react";
import { useState } from "react";

import {
	createCategoryApi,
	updateCategoryApi,
} from "../../../api/categoryApi.js";

import "./CategoryForm.css";

const createInitialForm = (category) => ({
	name: category?.name || "",
	slug: category?.slug || "",
	type: category?.type || "TRADE",
	description: category?.description || "",
	displayOrder: category?.displayOrder ?? 0,
	isActive: category?.isActive ?? true,
});

export default function CategoryForm({
	open,
	category,
	onClose,
	onSuccess,
}) {
	const [form, setForm] = useState(() =>
		createInitialForm(category),
	);

	const [loading, setLoading] =
		useState(false);

	const [error, setError] = useState("");

	if (!open) {
		return null;
	}

	const handleChange = (event) => {
		const {
			name,
			value,
			type,
			checked,
		} = event.target;

		setForm((current) => ({
			...current,
			[name]:
				type === "checkbox"
					? checked
					: value,
		}));
	};

	const handleNameChange = (event) => {
		const value = event.target.value;

		setForm((current) => ({
			...current,
			name: value,
			slug: category
				? current.slug
				: value
						.toLowerCase()
						.trim()
						.replace(
							/[^a-z0-9]+/g,
							"-",
						)
						.replace(
							/^-|-$/g,
							"",
						),
		}));
	};

	const handleSubmit = async (event) => {
		event.preventDefault();

		try {
			setLoading(true);
			setError("");

			const payload = {
				...form,
				displayOrder: Number(
					form.displayOrder,
				),
			};

			if (category?.id) {
				await updateCategoryApi(
					category.id,
					payload,
				);
			} else {
				await createCategoryApi(payload);
			}

			await onSuccess?.();
			onClose();
		} catch (requestError) {
			setError(
				requestError.response?.data
					?.message ||
					"Unable to save category.",
			);
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="category-form-overlay">
			<div className="category-form-modal w-[calc(100%-24px)] max-w-2xl">
				<div className="category-form-header">
					<div>
						<p>Category Management</p>

						<h2>
							{category
								? "Edit Category"
								: "Create Category"}
						</h2>
					</div>

					<button
						type="button"
						onClick={onClose}
					>
						<X size={20} />
					</button>
				</div>

				<form
					onSubmit={handleSubmit}
					className="category-form-body"
				>
					<div className="grid grid-cols-1 gap-5 md:grid-cols-2">
						<div className="category-field">
							<label>Name</label>

							<input
								name="name"
								value={form.name}
								onChange={
									handleNameChange
								}
								required
							/>
						</div>

						<div className="category-field">
							<label>Slug</label>

							<input
								name="slug"
								value={form.slug}
								onChange={
									handleChange
								}
								required
							/>
						</div>

						<div className="category-field">
							<label>Type</label>

							<select
								name="type"
								value={form.type}
								onChange={
									handleChange
								}
							>
								<option value="BEAUTY">
									Beauty
								</option>

								<option value="MEDICAL">
									Medical
								</option>

								<option value="TRADE">
									Trade
								</option>
							</select>
						</div>

						<div className="category-field">
							<label>
								Display order
							</label>

							<input
								type="number"
								name="displayOrder"
								min="0"
								value={
									form.displayOrder
								}
								onChange={
									handleChange
								}
							/>
						</div>

						<div className="category-field md:col-span-2">
							<label>
								Description
							</label>

							<textarea
								name="description"
								rows="4"
								value={
									form.description
								}
								onChange={
									handleChange
								}
							/>
						</div>

						<label className="category-checkbox">
							<input
								type="checkbox"
								name="isActive"
								checked={
									form.isActive
								}
								onChange={
									handleChange
								}
							/>

							Active
						</label>
					</div>

					{error && (
						<div className="category-form-error">
							{error}
						</div>
					)}

					<div className="category-form-actions">
						<button
							type="button"
							onClick={onClose}
						>
							Cancel
						</button>

						<button
							type="submit"
							disabled={loading}
						>
							{loading
								? "Saving..."
								: "Save Category"}
						</button>
					</div>
				</form>
			</div>
		</div>
	);
}