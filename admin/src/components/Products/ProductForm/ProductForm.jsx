import { ImagePlus, Trash2, X } from "lucide-react";

import { useMemo, useRef, useState } from "react";

import {
    addProductImagesApi,
    createProductApi,
    removeProductImageApi,
    updateProductApi,
    updateProductThumbnailApi,
} from "../../../api/productApi.js";

import "./ProductForm.css";

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
const MAX_GALLERY_IMAGES = 10;

const createInitialForm = (product) => ({
	name: product?.name || "",
	slug: product?.slug || "",
	category: product?.category?.id || product?.category?._id || product?.category || "",
	type: product?.type || "TRADE",
	shortDescription: product?.shortDescription || "",
	description: product?.description || "",
	displayOrder: product?.displayOrder ?? 0,
	featured: product?.featured ?? false,
	isActive: product?.isActive ?? true,
	specifications: product?.specifications || [],
});

export default function ProductForm({ open, product, categories, onClose, onSuccess }) {
	const [form, setForm] = useState(() => createInitialForm(product));

	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");

	const [thumbnailFile, setThumbnailFile] = useState(null);

	const [thumbnailPreview, setThumbnailPreview] = useState(product?.thumbnail?.url || "");

	const [galleryFiles, setGalleryFiles] = useState([]);

	const [galleryPreviews, setGalleryPreviews] = useState(
		(product?.images || []).map((image) => ({
			...image,
			isNew: false,
		})),
	);

	const thumbnailInputRef = useRef(null);
	const galleryInputRef = useRef(null);

	const filteredCategories = useMemo(() => {
		if (!form.type) {
			return [];
		}

		return (categories || []).filter((category) => category.type === form.type);
	}, [categories, form.type]);

	if (!open) {
		return null;
	}

	const handleChange = (event) => {
		const { name, value, type, checked } = event.target;

		if (name === "type") {
			setForm((current) => ({
				...current,
				type: value,
				category: "",
			}));

			return;
		}

		setForm((current) => ({
			...current,
			[name]: type === "checkbox" ? checked : value,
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
						.replace(/[^a-z0-9]+/g, "-")
						.replace(/^-|-$/g, ""),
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

	const updateSpecification = (index, key, value) => {
		setForm((current) => ({
			...current,
			specifications: current.specifications.map((item, itemIndex) =>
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
			specifications: current.specifications.filter((_, itemIndex) => itemIndex !== index),
		}));
	};

	const handleThumbnailSelect = (event) => {
		const file = event.target.files?.[0];

		if (!file) {
			return;
		}

		if (file.size > MAX_IMAGE_SIZE) {
			setError("Thumbnail must not exceed 5 MB.");

			event.target.value = "";

			return;
		}

		if (thumbnailPreview?.startsWith("blob:")) {
			URL.revokeObjectURL(thumbnailPreview);
		}

		const previewUrl = URL.createObjectURL(file);

		setThumbnailFile(file);
		setThumbnailPreview(previewUrl);
		setError("");

		event.target.value = "";
	};

	const removeSelectedThumbnail = () => {
		if (!thumbnailFile) {
			return;
		}

		if (thumbnailPreview?.startsWith("blob:")) {
			URL.revokeObjectURL(thumbnailPreview);
		}

		setThumbnailFile(null);

		setThumbnailPreview(product?.thumbnail?.url || "");
	};

	const handleGallerySelect = (event) => {
		const files = Array.from(event.target.files || []);

		if (files.length === 0) {
			return;
		}

		const oversized = files.some((file) => file.size > MAX_IMAGE_SIZE);

		if (oversized) {
			setError("Each product image must not exceed 5 MB.");

			event.target.value = "";

			return;
		}

		if (galleryPreviews.length + files.length > MAX_GALLERY_IMAGES) {
			setError(`A product may contain a maximum of ${MAX_GALLERY_IMAGES} gallery images.`);

			event.target.value = "";

			return;
		}

		const newItems = files.map((file) => ({
			url: URL.createObjectURL(file),
			alt: file.name,
			file,
			isNew: true,
		}));

		setGalleryFiles((current) => [...current, ...files]);

		setGalleryPreviews((current) => [...current, ...newItems]);

		setError("");

		event.target.value = "";
	};

	const removeGalleryImage = async (index) => {
		const target = galleryPreviews[index];

		if (!target) {
			return;
		}

		if (target.isNew) {
			if (target.url?.startsWith("blob:")) {
				URL.revokeObjectURL(target.url);
			}

			setGalleryFiles((current) => current.filter((file) => file !== target.file));

			setGalleryPreviews((current) => current.filter((_, itemIndex) => itemIndex !== index));

			return;
		}

		const productId = product?.id || product?._id;

		if (!productId || !target.publicId) {
			return;
		}

		try {
			setLoading(true);
			setError("");

			await removeProductImageApi(productId, target.publicId);

			setGalleryPreviews((current) => current.filter((_, itemIndex) => itemIndex !== index));

			await onSuccess?.();
		} catch (requestError) {
			console.error("Remove product image error:", requestError);

			setError(requestError.response?.data?.message || "Unable to remove product image.");
		} finally {
			setLoading(false);
		}
	};

	const handleSubmit = async (event) => {
		event.preventDefault();

		try {
			setLoading(true);
			setError("");

			const payload = {
				...form,
				displayOrder: Number(form.displayOrder),
				specifications: form.specifications.filter((item) => item.title?.trim() && item.value?.trim()),
			};

			let savedProduct = null;

			if (product?.id || product?._id) {
				const response = await updateProductApi(product.id || product._id, payload);

				savedProduct = response?.data?.product;
			} else {
				const response = await createProductApi(payload);

				savedProduct = response?.data?.product;
			}

			const productId = savedProduct?.id || savedProduct?._id || product?.id || product?._id;

			if (!productId) {
				throw new Error("Product ID was not returned.");
			}

			if (thumbnailFile) {
				await updateProductThumbnailApi(productId, thumbnailFile, form.name);
			}

			if (galleryFiles.length > 0) {
				await addProductImagesApi(productId, galleryFiles, form.name);
			}

			await onSuccess?.();

			onClose();
		} catch (requestError) {
			console.error("Save product error:", requestError);

			setError(requestError.response?.data?.message || requestError.message || "Unable to save product.");
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="product-form-overlay">
			<div className="product-form-modal w-[calc(100%-24px)] max-w-4xl">
				<div className="product-form-header">
					<div>
						<p>Product Management</p>

						<h2>{product ? "Edit Product" : "Create Product"}</h2>
					</div>

					<button type="button" onClick={onClose} aria-label="Close" disabled={loading}>
						<X size={20} />
					</button>
				</div>

				<form onSubmit={handleSubmit} className="product-form-body">
					<div className="grid grid-cols-1 gap-5 md:grid-cols-2">
						<div className="product-field">
							<label>Name</label>

							<input name="name" value={form.name} onChange={handleNameChange} required />
						</div>

						<div className="product-field">
							<label>Slug</label>

							<input name="slug" value={form.slug} onChange={handleChange} required />
						</div>

						<div className="product-field">
							<label>Type</label>

							<select name="type" value={form.type} onChange={handleChange} required>
								<option value="BEAUTY">Beauty</option>

								<option value="MEDICAL">Medical</option>

								<option value="TRADE">Trade</option>
							</select>
						</div>

						<div className="product-field">
							<label>Category</label>

							<select name="category" value={form.category} onChange={handleChange} required>
								<option value="">Select category</option>

								{filteredCategories.map((category) => (
									<option key={category.id || category._id} value={category.id || category._id}>
										{category.name}
									</option>
								))}
							</select>

							{filteredCategories.length === 0 && (
								<p className="product-field__hint">
									No categories for {form.type}. Create one in Categories first.
								</p>
							)}
						</div>

						<div className="product-field md:col-span-2">
							<label>Short description</label>

							<textarea
								name="shortDescription"
								value={form.shortDescription}
								onChange={handleChange}
								rows="2"
							/>
						</div>

						<div className="product-field md:col-span-2">
							<label>Description</label>

							<textarea name="description" value={form.description} onChange={handleChange} rows="5" />
						</div>

						<div className="product-field">
							<label>Display order</label>

							<input
								type="number"
								name="displayOrder"
								min="0"
								value={form.displayOrder}
								onChange={handleChange}
							/>
						</div>

						<div className="product-checkboxes">
							<label>
								<input
									type="checkbox"
									name="featured"
									checked={form.featured}
									onChange={handleChange}
								/>
								Featured
							</label>

							<label>
								<input
									type="checkbox"
									name="isActive"
									checked={form.isActive}
									onChange={handleChange}
								/>
								Active
							</label>
						</div>
					</div>

					<div className="product-specifications">
						<div className="product-specifications__header">
							<h3>Specifications</h3>

							<button type="button" onClick={addSpecification}>
								+ Add
							</button>
						</div>

						{form.specifications.map((item, index) => (
							<div
								key={index}
								className="product-specification grid grid-cols-1 gap-3 sm:grid-cols-[1fr_1fr_auto]"
							>
								<input
									placeholder="Title"
									value={item.title}
									onChange={(event) => updateSpecification(index, "title", event.target.value)}
								/>

								<input
									placeholder="Value"
									value={item.value}
									onChange={(event) => updateSpecification(index, "value", event.target.value)}
								/>

								<button type="button" onClick={() => removeSpecification(index)}>
									Remove
								</button>
							</div>
						))}
					</div>

					<div className="product-media">
						<div className="product-media__header">
							<p>MEDIA</p>

							<h3>Product Images</h3>

							<span>Add one thumbnail and up to 10 additional product images.</span>
						</div>

						<div className="product-media__section">
							<div className="product-media__title">
								<div>
									<h4>Main Thumbnail</h4>

									<p>Used in product cards and as the main product image.</p>
								</div>

								<button
									type="button"
									className="product-media__button"
									onClick={() => thumbnailInputRef.current?.click()}
								>
									<ImagePlus size={16} />

									{thumbnailPreview ? "Replace Image" : "Choose Image"}
								</button>

								<input
									ref={thumbnailInputRef}
									type="file"
									accept="image/png,image/jpeg,image/jpg,image/webp"
									hidden
									onChange={handleThumbnailSelect}
								/>
							</div>

							<div className="product-thumbnail-preview">
								{thumbnailPreview ? (
									<>
										<img src={thumbnailPreview} alt={form.name || "Product thumbnail"} />

										{thumbnailFile && (
											<button
												type="button"
												className="product-thumbnail-remove"
												onClick={removeSelectedThumbnail}
												aria-label="Remove selected thumbnail"
											>
												<X size={16} />
											</button>
										)}
									</>
								) : (
									<button
										type="button"
										className="product-media__empty"
										onClick={() => thumbnailInputRef.current?.click()}
									>
										<ImagePlus size={28} />

										<strong>Choose thumbnail</strong>

										<span>JPG, PNG or WEBP · Max 5MB</span>
									</button>
								)}
							</div>
						</div>

						<div className="product-media__section">
							<div className="product-media__title">
								<div>
									<h4>Product Gallery</h4>

									<p>Additional images displayed on the product detail page.</p>
								</div>

								<button
									type="button"
									className="product-media__button"
									onClick={() => galleryInputRef.current?.click()}
									disabled={galleryPreviews.length >= MAX_GALLERY_IMAGES}
								>
									<ImagePlus size={16} />
									Add Images
								</button>

								<input
									ref={galleryInputRef}
									type="file"
									multiple
									accept="image/png,image/jpeg,image/jpg,image/webp"
									hidden
									onChange={handleGallerySelect}
								/>
							</div>

							<div className="product-gallery__counter">
								{galleryPreviews.length}/{MAX_GALLERY_IMAGES} images
							</div>

							{galleryPreviews.length === 0 ? (
								<button
									type="button"
									className="product-gallery-empty"
									onClick={() => galleryInputRef.current?.click()}
								>
									<ImagePlus size={28} />

									<strong>Add product images</strong>

									<span>Select multiple images · Max 5MB each</span>
								</button>
							) : (
								<div
									className="
										product-gallery
										grid
										grid-cols-2
										gap-3
										sm:grid-cols-3
										md:grid-cols-4
									"
								>
									{galleryPreviews.map((image, index) => (
										<div
											key={image.publicId || image.url || index}
											className="product-gallery__item"
										>
											<img src={image.url} alt={image.alt || `${form.name} ${index + 1}`} />

											<button
												type="button"
												className="product-gallery__remove"
												onClick={() => removeGalleryImage(index)}
												disabled={loading}
												aria-label="Remove product image"
											>
												<Trash2 size={15} />
											</button>

											{image.isNew && <span className="product-gallery__new">New</span>}
										</div>
									))}
								</div>
							)}
						</div>
					</div>

					{error && <div className="product-form-error">{error}</div>}

					<div className="product-form-actions">
						<button type="button" className="product-form-cancel" onClick={onClose} disabled={loading}>
							Cancel
						</button>

						<button type="submit" className="product-form-save" disabled={loading}>
							{loading ? "Saving..." : product ? "Update Product" : "Save Product"}
						</button>
					</div>
				</form>
			</div>
		</div>
	);
}
