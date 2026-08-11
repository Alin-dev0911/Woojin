import {
	ImagePlus,
	LoaderCircle,
	Trash2,
	Upload,
} from "lucide-react";
import { useRef, useState } from "react";

import {
	removeProductImageApi,
	updateProductThumbnailApi,
	uploadProductImagesApi,
} from "../../../api/productApi.js";

import "./ProductMediaManager.css";

export default function ProductMediaManager({
	product,
	onUpdated,
}) {
	const thumbnailInputRef = useRef(null);
	const galleryInputRef = useRef(null);

	const [thumbnailUploading, setThumbnailUploading] =
		useState(false);

	const [galleryUploading, setGalleryUploading] =
		useState(false);

	const [deletingPublicId, setDeletingPublicId] =
		useState("");

	const [error, setError] = useState("");

	if (!product?.id) {
		return null;
	}

	const handleThumbnailUpload = async (event) => {
		const file = event.target.files?.[0];

		if (!file) {
			return;
		}

		try {
			setThumbnailUploading(true);
			setError("");

			await updateProductThumbnailApi(
				product.id,
				file,
				product.name,
			);

			await onUpdated?.();
		} catch (requestError) {
			setError(
				requestError.response?.data?.message ||
					"Unable to upload thumbnail.",
			);
		} finally {
			setThumbnailUploading(false);

			event.target.value = "";
		}
	};

	const handleGalleryUpload = async (event) => {
		const files = Array.from(
			event.target.files || [],
		);

		if (!files.length) {
			return;
		}

		try {
			setGalleryUploading(true);
			setError("");

			await uploadProductImagesApi(
				product.id,
				files,
				product.name,
			);

			await onUpdated?.();
		} catch (requestError) {
			setError(
				requestError.response?.data?.message ||
					"Unable to upload product images.",
			);
		} finally {
			setGalleryUploading(false);

			event.target.value = "";
		}
	};

	const handleDeleteImage = async (publicId) => {
		if (!publicId) {
			return;
		}

		try {
			setDeletingPublicId(publicId);
			setError("");

			await removeProductImageApi(
				product.id,
				publicId,
			);

			await onUpdated?.();
		} catch (requestError) {
			setError(
				requestError.response?.data?.message ||
					"Unable to remove product image.",
			);
		} finally {
			setDeletingPublicId("");
		}
	};

	return (
		<section className="product-media-manager">
			<div className="product-media-manager__heading">
				<div>
					<p>Media</p>
					<h3>Product Images</h3>
					<span>
						Manage thumbnail and gallery
						images.
					</span>
				</div>
			</div>

			<div className="product-media-grid grid grid-cols-1 gap-5 xl:grid-cols-[320px_1fr]">
				<section className="product-media-card">
					<div className="product-media-card__header">
						<div>
							<p>Thumbnail</p>
							<h4>Main image</h4>
						</div>

						<button
							type="button"
							onClick={() =>
								thumbnailInputRef.current?.click()
							}
							disabled={thumbnailUploading}
						>
							{thumbnailUploading ? (
								<LoaderCircle
									size={16}
									className="animate-spin"
								/>
							) : (
								<Upload size={16} />
							)}

							<span>
								{thumbnailUploading
									? "Uploading..."
									: product.thumbnail
											?.url
										? "Replace"
										: "Upload"}
							</span>
						</button>

						<input
							ref={thumbnailInputRef}
							type="file"
							accept="image/*"
							hidden
							onChange={
								handleThumbnailUpload
							}
						/>
					</div>

					<div className="product-thumbnail-preview">
						{product.thumbnail?.url ? (
							<img
								src={
									product.thumbnail.url
								}
								alt={
									product.thumbnail.alt ||
									product.name
								}
							/>
						) : (
							<div className="product-thumbnail-empty">
								<ImagePlus size={30} />

								<span>
									No thumbnail
								</span>
							</div>
						)}
					</div>

					<p className="product-media-help">
						Recommended: JPG, PNG or WEBP.
						Keep the file below the upload
						limit configured on the server.
					</p>
				</section>

				<section className="product-media-card">
					<div className="product-media-card__header">
						<div>
							<p>Gallery</p>
							<h4>
								Additional images
							</h4>
						</div>

						<button
							type="button"
							onClick={() =>
								galleryInputRef.current?.click()
							}
							disabled={galleryUploading}
						>
							{galleryUploading ? (
								<LoaderCircle
									size={16}
									className="animate-spin"
								/>
							) : (
								<ImagePlus size={16} />
							)}

							<span>
								{galleryUploading
									? "Uploading..."
									: "Add Images"}
							</span>
						</button>

						<input
							ref={galleryInputRef}
							type="file"
							accept="image/*"
							multiple
							hidden
							onChange={
								handleGalleryUpload
							}
						/>
					</div>

					{product.images?.length ? (
						<div className="product-gallery grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
							{product.images.map(
								(image) => (
									<article
										key={
											image.publicId
										}
										className="product-gallery-item"
									>
										<img
											src={
												image.url
											}
											alt={
												image.alt ||
												product.name
											}
										/>

										<button
											type="button"
											title="Delete image"
											disabled={
												deletingPublicId ===
												image.publicId
											}
											onClick={() =>
												handleDeleteImage(
													image.publicId,
												)
											}
										>
											{deletingPublicId ===
											image.publicId ? (
												<LoaderCircle
													size={15}
													className="animate-spin"
												/>
											) : (
												<Trash2
													size={15}
												/>
											)}
										</button>
									</article>
								),
							)}
						</div>
					) : (
						<div className="product-gallery-empty">
							<ImagePlus size={30} />

							<strong>
								No gallery images
							</strong>

							<span>
								Upload product detail
								images here.
							</span>
						</div>
					)}
				</section>
			</div>

			{error && (
				<div className="product-media-error">
					{error}
				</div>
			)}
		</section>
	);
}