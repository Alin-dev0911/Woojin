import {
	AlertTriangle,
	X,
} from "lucide-react";

import { useState } from "react";

import { deleteContact } from "../../../api/contactApi";

import "./ContactDeleteModal.css";

export default function ContactDeleteModal({
	contact,
	onClose,
	onDeleted,
}) {
	const [deleting, setDeleting] = useState(false);
	const [error, setError] = useState("");

	const handleDelete = async () => {
		if (!contact?.id) {
			return;
		}

		try {
			setDeleting(true);
			setError("");

			await deleteContact(contact.id);

			if (onDeleted) {
				await onDeleted();
			}

			onClose();
		} catch (error) {
			console.error(
				"Failed to delete contact:",
				error,
			);

			setError(
				error.response?.data?.message ||
					"Failed to delete contact.",
			);
		} finally {
			setDeleting(false);
		}
	};

	if (!contact) {
		return null;
	}

	return (
		<div className="contact-delete-overlay">
			<div className="contact-delete-modal">
				<div className="contact-delete-header">
					<div className="contact-delete-icon">
						<AlertTriangle size={22} />
					</div>

					<button
						type="button"
						className="contact-delete-close"
						onClick={onClose}
						disabled={deleting}
					>
						<X size={19} />
					</button>
				</div>

				<div className="contact-delete-content">
					<h2>Delete contact?</h2>

					<p>
						Are you sure you want to delete
						this contact request from{" "}
						<strong>
							{contact.fullName}
						</strong>
						?
					</p>

					<div className="contact-delete-info">
						<span>Subject</span>

						<strong>
							{contact.subject}
						</strong>
					</div>

					<p className="contact-delete-warning">
						This contact will be removed from
						the admin contact list.
					</p>

					{error && (
						<div className="contact-delete-error">
							{error}
						</div>
					)}
				</div>

				<div className="contact-delete-footer">
					<button
						type="button"
						className="contact-delete-cancel"
						onClick={onClose}
						disabled={deleting}
					>
						Cancel
					</button>

					<button
						type="button"
						className="contact-delete-confirm"
						onClick={handleDelete}
						disabled={deleting}
					>
						{deleting
							? "Deleting..."
							: "Delete contact"}
					</button>
				</div>
			</div>
		</div>
	);
}