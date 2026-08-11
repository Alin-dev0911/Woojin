import {
	ImagePlus,
	LoaderCircle,
	X,
} from "lucide-react";
import {
	useRef,
	useState,
} from "react";

import {
	createPostApi,
	updatePostApi,
	updatePostThumbnailApi,
} from "../../../api/postApi.js";

import "./PostForm.css";

const createInitialForm = (post) => ({
	title: post?.title || "",
	slug: post?.slug || "",

	category:
		post?.category || "NEWS",

	status:
		post?.status || "DRAFT",

	excerpt:
		post?.excerpt || "",

	content:
		post?.content || "",

	tags:
		post?.tags?.join(", ") || "",

	featured:
		post?.featured ?? false,

	seoTitle:
		post?.seoTitle || "",

	seoDescription:
		post?.seoDescription || "",
});

export default function PostForm({
	open,
	post,
	onClose,
	onSuccess,
}) {
	const [form, setForm] = useState(() =>
		createInitialForm(post),
	);

	const [thumbnailFile, setThumbnailFile] =
		useState(null);

	const [
		thumbnailPreview,
		setThumbnailPreview,
	] = useState(
		post?.thumbnail?.url || "",
	);

	const [loading, setLoading] =
		useState(false);

	const [error, setError] =
		useState("");

	const thumbnailInputRef = useRef(null);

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

	const handleTitleChange = (event) => {
		const value = event.target.value;

		setForm((current) => ({
			...current,

			title: value,

			slug: post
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

	const handleThumbnailSelect = (event) => {
	const file = event.target.files?.[0];

	if (!file) {
		return;
	}

	const maxSize = 5 * 1024 * 1024;

	if (file.size > maxSize) {
		setError(
			"Thumbnail must not exceed 5 MB.",
		);

		event.target.value = "";

		return;
	}

	setError("");

	setThumbnailFile(file);

	const previewUrl =
		URL.createObjectURL(file);

	setThumbnailPreview(previewUrl);
};

	const handleSubmit = async (event) => {
		event.preventDefault();

		try {
			setLoading(true);
			setError("");

			const payload = {
				...form,

				tags: form.tags
					.split(",")
					.map((tag) =>
						tag.trim(),
					)
					.filter(Boolean),
			};

			let savedPost = null;

			if (post?.id) {
				const response =
					await updatePostApi(
						post.id,
						payload,
					);

				savedPost =
					response?.data?.post;
			} else {
				const response =
					await createPostApi(
						payload,
					);

				savedPost =
					response?.data?.post;
			}

			const postId =
				savedPost?.id ||
				post?.id;

			if (
				thumbnailFile &&
				postId
			) {
				await updatePostThumbnailApi(
					postId,
					thumbnailFile,
					form.title,
				);
			}

			await onSuccess?.();

			onClose();
		} catch (requestError) {
			console.error(
				"Save post error:",
				requestError,
			);

			setError(
				requestError.response?.data
					?.message ||
					"Unable to save post.",
			);
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="post-form-overlay">
			<div className="post-form-modal w-[calc(100%-24px)] max-w-5xl">
				<div className="post-form-header">
					<div>
						<p>
							News Management
						</p>

						<h2>
							{post
								? "Edit Post"
								: "Create Post"}
						</h2>
					</div>

					<button
						type="button"
						className="post-form-close"
						onClick={onClose}
						aria-label="Close"
					>
						<X size={20} />
					</button>
				</div>

				<form
					className="post-form-body"
					onSubmit={handleSubmit}
				>
					<div className="grid grid-cols-1 gap-5 md:grid-cols-2">
						<div className="post-field">
							<label>
								Title
							</label>

							<input
								name="title"
								value={
									form.title
								}
								onChange={
									handleTitleChange
								}
								placeholder="Enter post title"
								required
							/>
						</div>

						<div className="post-field">
							<label>
								Slug
							</label>

							<input
								name="slug"
								value={
									form.slug
								}
								onChange={
									handleChange
								}
								placeholder="post-slug"
								required
							/>
						</div>

						<div className="post-field">
							<label>
								Category
							</label>

							<input
								name="category"
								value={
									form.category
								}
								onChange={
									handleChange
								}
								placeholder="NEWS"
							/>
						</div>

						<div className="post-field">
							<label>
								Status
							</label>

							<select
								name="status"
								value={
									form.status
								}
								onChange={
									handleChange
								}
							>
								<option value="DRAFT">
									Draft
								</option>

								<option value="PUBLISHED">
									Published
								</option>

								<option value="HIDDEN">
									Hidden
								</option>
							</select>
						</div>

						<div className="post-field md:col-span-2">
							<label>
								Excerpt
							</label>

							<textarea
								name="excerpt"
								value={
									form.excerpt
								}
								onChange={
									handleChange
								}
								rows="3"
								placeholder="Short summary of the article..."
							/>
						</div>

						<div className="post-field md:col-span-2">
							<label>
								Content
							</label>

							<textarea
								name="content"
								value={
									form.content
								}
								onChange={
									handleChange
								}
								rows="12"
								placeholder="Write article content here..."
								required
							/>
						</div>

						<div className="post-field md:col-span-2">
							<label>
								Tags
							</label>

							<input
								name="tags"
								value={
									form.tags
								}
								onChange={
									handleChange
								}
								placeholder="WooJin, Global, Korea"
							/>
						</div>

						<div className="post-field">
							<label>
								SEO Title
							</label>

							<input
								name="seoTitle"
								value={
									form.seoTitle
								}
								onChange={
									handleChange
								}
								placeholder="SEO title"
							/>
						</div>

						<div className="post-featured-field">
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

								<span>
									Featured post
								</span>
							</label>

							<p>
								Show this article in
								featured sections.
							</p>
						</div>

						<div className="post-field md:col-span-2">
							<label>
								SEO Description
							</label>

							<textarea
								name="seoDescription"
								value={
									form.seoDescription
								}
								onChange={
									handleChange
								}
								rows="3"
								placeholder="SEO description..."
							/>
						</div>
					</div>

					<div className="post-media-section">
						<div className="post-media-header">
							<div>
								<p>
									Media
								</p>

								<h3>
									Post Thumbnail
								</h3>

								<span>
									Choose the main
									image displayed on
									the news page.
								</span>
							</div>

							<button
								type="button"
								className="post-media-upload"
								onClick={() =>
									thumbnailInputRef.current?.click()
								}
							>
								<ImagePlus
									size={16}
								/>

								{thumbnailPreview
									? "Replace Image"
									: "Choose Image"}
							</button>

							<input
								ref={
									thumbnailInputRef
								}
								type="file"
								accept="image/png,image/jpeg,image/jpg,image/webp"
								hidden
								onChange={
									handleThumbnailSelect
								}
							/>
						</div>

						<div className="post-media-preview">
							{thumbnailPreview ? (
								<img
									src={
										thumbnailPreview
									}
									alt={
										form.title ||
										"Post thumbnail"
									}
								/>
							) : (
								<button
									type="button"
									className="post-media-empty"
									onClick={() =>
										thumbnailInputRef.current?.click()
									}
								>
									<div className="post-media-empty__icon">
										<ImagePlus
											size={
												26
											}
										/>
									</div>

									<strong>
										Choose a
										thumbnail
									</strong>

									<span>
										JPG, PNG or
										WEBP · 16:9
										recommended
									</span>
								</button>
							)}
						</div>
					</div>

					{error && (
						<div className="post-form-error">
							{error}
						</div>
					)}

					<div className="post-form-actions">
						<button
							type="button"
							className="post-form-cancel"
							onClick={onClose}
							disabled={
								loading
							}
						>
							Cancel
						</button>

						<button
							type="submit"
							className="post-form-save"
							disabled={
								loading
							}
						>
							{loading ? (
								<>
									<LoaderCircle
										size={15}
										className="animate-spin"
									/>

									Saving...
								</>
							) : post ? (
								"Update Post"
							) : (
								"Create Post"
							)}
						</button>
					</div>
				</form>
			</div>
		</div>
	);
}