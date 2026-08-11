import {
	Eye,
	Search,
	Trash2,
} from "lucide-react";

import {
	useEffect,
	useState,
} from "react";

import {
    getContacts,
} from "../../api/contactApi";
import ContactDetailModal from "../../components/Contacts/ContactDetailModal/ContactDetailModal";
import ContactDeleteModal from "../../components/Contacts/ContactDeleteModal/ContactDeleteModal";
import "./Contacts.css";

export default function Contacts() {
    
	const [contacts, setContacts] = useState([]);
	const [loading, setLoading] = useState(true);

	const [search, setSearch] = useState("");
	const [status, setStatus] = useState("");

	const [page, setPage] = useState(1);
    const [selectedContactId, setSelectedContactId] =
	useState(null);

    const [contactToDelete, setContactToDelete] =
        useState(null);
	const [pagination, setPagination] = useState({
		page: 1,
		limit: 20,
		totalItems: 0,
		totalPages: 1,
	});

	const fetchContacts = async () => {
		try {
			setLoading(true);

			const response = await getContacts({
				page,
				limit: 20,
				search,
				status,
			});

			setContacts(
				response.data?.contacts || [],
			);

			setPagination(
				response.data?.pagination || {
					page: 1,
					limit: 20,
					totalItems: 0,
					totalPages: 1,
				},
			);
		} catch (error) {
			console.error(
				"Failed to fetch contacts:",
				error,
			);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		const timeout = setTimeout(() => {
			fetchContacts();
		}, 300);

		return () => clearTimeout(timeout);
	}, [search, status, page]);

	const handleStatusChange = (event) => {
		setStatus(event.target.value);
		setPage(1);
	};

	const handleSearchChange = (event) => {
		setSearch(event.target.value);
		setPage(1);
	};

	const formatDate = (date) => {
		if (!date) {
			return "—";
		}

		return new Intl.DateTimeFormat(
			"en-GB",
			{
				day: "2-digit",
				month: "2-digit",
				year: "numeric",
			},
		).format(new Date(date));
	};

	const getStatusLabel = (value) => {
		switch (value) {
			case "NEW":
				return "New";

			case "IN_PROGRESS":
				return "In progress";

			case "DONE":
				return "Done";

			default:
				return value;
		}
	};

	return (
		<div className="contacts-page">
			<div className="contacts-heading">
				<div>
					<span className="contacts-eyebrow">
						CONTENT
					</span>

					<h1>Contacts</h1>

					<p>
						Manage customer inquiries and
						contact requests.
					</p>
				</div>
			</div>

			<div className="contacts-toolbar">
				<div className="contacts-search">
					<Search size={18} />

					<input
						type="text"
						placeholder="Search contacts..."
						value={search}
						onChange={handleSearchChange}
					/>
				</div>

				<select
					className="contacts-status-filter"
					value={status}
					onChange={handleStatusChange}
				>
					<option value="">
						All statuses
					</option>

					<option value="NEW">
						New
					</option>

					<option value="IN_PROGRESS">
						In progress
					</option>

					<option value="DONE">
						Done
					</option>
				</select>
			</div>

			<div className="contacts-table-wrapper">
				<table className="contacts-table">
					<thead>
						<tr>
							<th>CONTACT</th>
							<th>SUBJECT</th>
							<th>STATUS</th>
							<th>ASSIGNED TO</th>
							<th>RECEIVED</th>
							<th></th>
						</tr>
					</thead>

					<tbody>
						{loading ? (
							<tr>
								<td
									colSpan="6"
									className="contacts-empty"
								>
									Loading contacts...
								</td>
							</tr>
						) : contacts.length === 0 ? (
							<tr>
								<td
									colSpan="6"
									className="contacts-empty"
								>
									No contacts found.
								</td>
							</tr>
						) : (
							contacts.map(
								(contact) => (
									<tr key={contact.id}>
										<td>
											<div className="contact-person">
												<div className="contact-avatar">
													{contact.fullName
														?.charAt(0)
														?.toUpperCase()}
												</div>

												<div>
													<strong>
														{
															contact.fullName
														}
													</strong>

													<span>
														{
															contact.email
														}
													</span>
												</div>
											</div>
										</td>

										<td>
											<div className="contact-subject">
												{
													contact.subject
												}
											</div>

											{contact.company && (
												<span className="contact-company">
													{
														contact.company
													}
												</span>
											)}
										</td>

										<td>
											<span
												className={`contact-status contact-status-${contact.status
													.toLowerCase()
													.replace(
														"_",
														"-",
													)}`}
											>
												{getStatusLabel(
													contact.status,
												)}
											</span>
										</td>

										<td>
											{contact.assignedTo
												?.fullName ||
												"Unassigned"}
										</td>

										<td>
											{formatDate(
												contact.createdAt,
											)}
										</td>

										<td>
											<div className="contact-actions">
												<button
                                                    type="button"
                                                    className="contact-action-button"
                                                    title="View contact"
                                                    onClick={() =>
                                                        setSelectedContactId(contact.id)
                                                    }
                                                >
                                                    <Eye size={17} />
                                                </button>

												<button
                                                    type="button"
                                                    className="contact-action-button"
                                                    title="Delete contact"
                                                    onClick={() =>
                                                        setContactToDelete(contact)
                                                    }
                                                >
                                                    <Trash2 size={17} />
                                                </button>
											</div>
										</td>
									</tr>
								),
							)
						)}
					</tbody>
				</table>

							{pagination.totalPages > 1 && (
				<div className="contacts-pagination">
					<button
						type="button"
						disabled={
							pagination.page <= 1
						}
						onClick={() =>
							setPage(
								(current) =>
									current - 1,
							)
						}
					>
						Previous
					</button>

					<span>
						Page {pagination.page} of{" "}
						{pagination.totalPages}
					</span>

					<button
						type="button"
						disabled={
							pagination.page >=
							pagination.totalPages
						}
						onClick={() =>
							setPage(
								(current) =>
									current + 1,
							)
						}
					>
						Next
					</button>
				</div>
			)}
		</div>

		{selectedContactId && (
	<ContactDetailModal
		contactId={selectedContactId}
		onClose={() =>
			setSelectedContactId(null)
		}
		onUpdated={fetchContacts}
	/>
)}

{contactToDelete && (
	<ContactDeleteModal
		contact={contactToDelete}
		onClose={() =>
			setContactToDelete(null)
		}
		onDeleted={fetchContacts}
	/>
)}
	</div>
        
	);
}