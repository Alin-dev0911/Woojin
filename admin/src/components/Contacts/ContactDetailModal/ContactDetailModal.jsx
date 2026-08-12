import { X } from "lucide-react";
import { useEffect, useState } from "react";

import { getContactDetail, updateContact } from "../../../api/contactApi";

import { getUsers } from "../../../api/userApi";

import "./ContactDetailModal.css";

export default function ContactDetailModal({ contactId, onClose, onUpdated }) {
	const [contact, setContact] = useState(null);

	const [loading, setLoading] = useState(true);
	const [saving, setSaving] = useState(false);

	const [users, setUsers] = useState([]);
	const [usersLoading, setUsersLoading] = useState(false);

	const [status, setStatus] = useState("NEW");

	const [assignedTo, setAssignedTo] = useState("");

	const [internalNote, setInternalNote] = useState("");

	useEffect(() => {
		if (!contactId) {
			return;
		}

		const fetchContact = async () => {
			try {
				setLoading(true);

				const response = await getContactDetail(contactId);

				const data = response.data?.contact;

				setContact(data);

				setStatus(data?.status || "NEW");

				setAssignedTo(data?.assignedTo?.id || data?.assignedTo?._id || "");

				setInternalNote(data?.internalNote || "");
			} catch (error) {
				console.error("Failed to fetch contact detail:", error);

				setContact(null);
			} finally {
				setLoading(false);
			}
		};

		fetchContact();
	}, [contactId]);

	useEffect(() => {
		const fetchUsers = async () => {
			try {
				setUsersLoading(true);

				const response = await getUsers({
					page: 1,
					limit: 100,
					status: "active",
				});

				setUsers(response.data?.users || []);
			} catch (error) {
				console.error("Failed to fetch users:", error);

				setUsers([]);
			} finally {
				setUsersLoading(false);
			}
		};

		fetchUsers();
	}, []);

	const handleSave = async () => {
		if (!contactId) {
			return;
		}

		try {
			setSaving(true);

			await updateContact(contactId, {
				status,
				assignedTo: assignedTo || null,
				internalNote,
			});

			if (onUpdated) {
				await onUpdated();
			}

			onClose();
		} catch (error) {
			console.error("Failed to update contact:", error);
		} finally {
			setSaving(false);
		}
	};

	if (!contactId) {
		return null;
	}

	return (
		<div className="contact-detail-overlay">
			<div className="contact-detail-modal">
				<div className="contact-detail-header">
					<div>
						<span className="contact-detail-eyebrow">CONTACT REQUEST</span>

						<h2>Contact Detail</h2>
					</div>

					<button type="button" className="contact-detail-close" onClick={onClose} disabled={saving}>
						<X size={20} />
					</button>
				</div>

				{loading ? (
					<div className="contact-detail-loading">Loading contact...</div>
				) : !contact ? (
					<div className="contact-detail-loading">Contact not found.</div>
				) : (
					<>
						<div className="contact-detail-body">
							<div className="contact-detail-grid">
								<div className="contact-detail-field">
									<label>Full name</label>

									<p>{contact.fullName || "—"}</p>
								</div>

								<div className="contact-detail-field">
									<label>Company</label>

									<p>{contact.company || "—"}</p>
								</div>

								<div className="contact-detail-field">
									<label>Email</label>

									<p>{contact.email || "—"}</p>
								</div>

								<div className="contact-detail-field">
									<label>Phone</label>

									<p>{contact.phone || "—"}</p>
								</div>

								<div className="contact-detail-field">
									<label>Country</label>

									<p>{contact.country || "—"}</p>
								</div>

								<div className="contact-detail-field">
									<label>Created at</label>

									<p>
										{contact.createdAt ? new Date(contact.createdAt).toLocaleString("en-GB") : "—"}
									</p>
								</div>
							</div>

							<div className="contact-detail-section">
								<label>Subject</label>

								<div className="contact-detail-box">{contact.subject}</div>
							</div>

							<div className="contact-detail-section">
								<label>Message</label>

								<div className="contact-detail-message">{contact.message}</div>
							</div>

							<div className="contact-detail-management">
								<div className="contact-detail-section">
									<label>Status</label>

									<select value={status} onChange={(event) => setStatus(event.target.value)}>
										<option value="NEW">New</option>

										<option value="IN_PROGRESS">In progress</option>

										<option value="DONE">Done</option>
									</select>
								</div>

								<div className="contact-detail-section">
									<label>Assigned to</label>

									<select
										value={assignedTo}
										onChange={(event) => setAssignedTo(event.target.value)}
										disabled={usersLoading}
									>
										<option value="">{usersLoading ? "Loading users..." : "Unassigned"}</option>

										{users.map((user) => (
											<option key={user.id || user._id} value={user.id || user._id}>
												{user.fullName || user.username || user.email}

												{user.department ? ` — ${user.department}` : ""}
											</option>
										))}
									</select>
								</div>
							</div>

							<div className="contact-detail-section">
								<label>Internal note</label>

								<textarea
									rows="5"
									value={internalNote}
									onChange={(event) => setInternalNote(event.target.value)}
									placeholder="Write an internal note..."
								/>
							</div>
						</div>

						<div className="contact-detail-footer">
							<button type="button" className="contact-detail-cancel" onClick={onClose} disabled={saving}>
								Cancel
							</button>

							<button
								type="button"
								className="contact-detail-save"
								onClick={handleSave}
								disabled={saving}
							>
								{saving ? "Saving..." : "Save changes"}
							</button>
						</div>
					</>
				)}
			</div>
		</div>
	);
}
