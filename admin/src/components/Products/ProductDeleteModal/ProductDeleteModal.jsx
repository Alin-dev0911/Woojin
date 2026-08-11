import "./ProductDeleteModal.css";

export default function ProductDeleteModal({
	open,
	product,
	loading,
	onClose,
	onConfirm,
}) {
	if (!open || !product) {
		return null;
	}

	return (
		<div className="product-delete-overlay">
			<div className="product-delete-modal">
				<p>Delete Product</p>

				<h2>
					Delete "{product.name}"?
				</h2>

				<span>
					This product will be removed from
					the website.
				</span>

				<div className="product-delete-actions">
					<button
						type="button"
						onClick={onClose}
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