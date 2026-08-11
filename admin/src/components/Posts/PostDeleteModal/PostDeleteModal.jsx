import "./PostDeleteModal.css";

export default function PostDeleteModal({
	open,
	post,
	loading,
	onClose,
	onConfirm,
}) {
	if (!open || !post) {
		return null;
	}

	return (
		<div className="post-delete-overlay">
			<div className="post-delete-modal">
				<p>Delete Post</p>

				<h2>
					Delete "{post.title}"?
				</h2>

				<span>
					This article will be permanently
					removed.
				</span>

				<div className="post-delete-actions">
					<button
						type="button"
						onClick={onClose}
						disabled={loading}
					>
						Cancel
					</button>

					<button
						type="button"
						onClick={onConfirm}
						disabled={loading}
					>
						{loading
							? "Deleting..."
							: "Delete"}
					</button>
				</div>
			</div>
		</div>
	);
}