import "./CategoryDeleteModal.css";

export default function CategoryDeleteModal({
	open,
	category,
	loading,
	onClose,
	onConfirm,
}) {
	if (!open || !category) {
		return null;
	}

	return (
		<div className="category-delete-overlay">
			<div className="category-delete-modal">
				<p>Delete Category</p>

				<h2>
					Delete "{category.name}"?
				</h2>

				<span>
					Products connected to this
					category may be affected.
				</span>

				<div className="category-delete-actions">
					<button
						type="button"
						onClick={onClose}
					>
						Cancel
					</button>

					<button
						type="button"
						disabled={loading}
						onClick={onConfirm}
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