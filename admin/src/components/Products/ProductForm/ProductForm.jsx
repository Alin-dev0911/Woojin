import { X } from "lucide-react";
import { useState } from "react";

import {
	createProductApi,
	updateProductApi,
} from "../../../api/productApi.js";

import ProductMediaManager from "../ProductMediaManager/ProductMediaManager.jsx";

import "./ProductForm.css";

const createInitialForm = (product) => ({
	name: product?.name || "",

	slug: product?.slug || "",

	category:
		product?.category?.id ||
		product?.category?._id ||
		product?.category ||
		"",

	type: product?.type || "TRADE",

	shortDescription:
		product?.shortDescription || "",

	description:
		product?.description || "",

	displayOrder:
		product?.displayOrder ?? 0,

	featured:
		product?.featured ?? false,

	isActive:
		product?.isActive ?? true,

	specifications:
		product?.specifications || [],
});

export default function ProductForm({
	open,
	product,
	categories,
	onClose,
	onSuccess,
}) {
	const [form, setForm] = useState(() =>
		createInitialForm(product),
	);

	const [loading, setLoading] =
		useState(false);

	const [error, setError] =
		useState("");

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

			slug: product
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

	const addSpecification = () => {
		setForm((current) => ({
			...current,

			specifications: [
				...current.specifications,
				{
					title: "",
					value: "",
				},
			],
		}));
	};

	const updateSpecification = (
		index,
		key,
		value,
	) => {
		setForm((current) => ({
			...current,

			specifications:
				current.specifications.map(
					(item, itemIndex) =>
						itemIndex === index
							? {
									...item,
									[key]: value,
								}
							: item,
				),
		}));
	};

	const removeSpecification = (index) => {
		setForm((current) => ({
			...current,

			specifications:
				current.specifications.filter(
					(_, itemIndex) =>
						itemIndex !== index,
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

				specifications:
					form.specifications.filter(
						(item) =>
							item.title.trim() &&
							item.value.trim(),
					),
			};

			if (product?.id) {
				await updateProductApi(
					product.id,
					payload,
				);
			} else {
				await createProductApi(
					payload,
				);
			}

			await onSuccess?.();

			onClose();
		} catch (requestError) {
			setError(
				requestError.response?.data
					?.message ||
					"Unable to save product.",
			);
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="product-form-overlay">
			<div className="product-form-modal w-[calc(100%-24px)] max-w-4xl">
				<div className="product-form-header">
					<div>
						<p>
							Product Management
						</p>

						<h2>
							{product
								? "Edit Product"
								: "Create Product"}
						</h2>
					</div>

					<button
						type="button"
						onClick={onClose}
						aria-label="Close"
					>
						<X size={20} />
					</button>
				</div>

				<form
					onSubmit={handleSubmit}
					className="product-form-body"
				>
					<div className="grid grid-cols-1 gap-5 md:grid-cols-2">
						<div className="product-field">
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

						<div className="product-field">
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

						<div className="product-field">
							<label>
								Category
							</label>

							<select
								name="category"
								value={
									form.category
								}
								onChange={
									handleChange
								}
								required
							>
								<option value="">
									Select category
								</option>

								{categories.map(
									(category) => (
										<option
											key={
												category.id
											}
											value={
												category.id
											}
										>
											{
												category.name
											}
										</option>
									),
								)}
							</select>
						</div>

						<div className="product-field">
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

						<div className="product-field md:col-span-2">
							<label>
								Short description
							</label>

							<textarea
								name="shortDescription"
								value={
									form.shortDescription
								}
								onChange={
									handleChange
								}
								rows="2"
							/>
						</div>

						<div className="product-field md:col-span-2">
							<label>
								Description
							</label>

							<textarea
								name="description"
								value={
									form.description
								}
								onChange={
									handleChange
								}
								rows="5"
							/>
						</div>

						<div className="product-field">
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

						<div className="product-checkboxes">
							<label>
								<input
									type="checkbox"
									name="featured"
									checked={
										form.featured
									}
									onChange={
										handleChange
									}
								/>

								Featured
							</label>

							<label>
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
					</div>

					<div className="product-specifications">
						<div className="product-specifications__header">
							<h3>
								Specifications
							</h3>

							<button
								type="button"
								onClick={
									addSpecification
								}
							>
								+ Add
							</button>
						</div>

						{form.specifications.map(
							(item, index) => (
								<div
									key={index}
									className="product-specification grid grid-cols-1 gap-3 sm:grid-cols-[1fr_1fr_auto]"
								>
									<input
										placeholder="Title"
										value={
											item.title
										}
										onChange={(
											event,
										) =>
											updateSpecification(
												index,
												"title",
												event
													.target
													.value,
											)
										}
									/>

									<input
										placeholder="Value"
										value={
											item.value
										}
										onChange={(
											event,
										) =>
											updateSpecification(
												index,
												"value",
												event
													.target
													.value,
											)
										}
									/>

									<button
										type="button"
										onClick={() =>
											removeSpecification(
												index,
											)
										}
									>
										Remove
									</button>
								</div>
							),
						)}
					</div>

					{product?.id && (
					<div className="product-form-media-section">
						<ProductMediaManager
							product={product}
							onUpdated={onSuccess}
						/>
					</div>
				)}

					{error && (
						<div className="product-form-error">
							{error}
						</div>
					)}

					<div className="product-form-actions">
						<button
							type="button"
							className="product-form-cancel"
							onClick={onClose}
						>
							Cancel
						</button>

						<button
							type="submit"
							className="product-form-save"
							disabled={loading}
						>
							{loading
								? "Saving..."
								: "Save Product"}
						</button>
					</div>
				</form>
			</div>
		</div>
	);
}