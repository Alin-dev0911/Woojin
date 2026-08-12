import { Edit3, Lock, Plus, Search, Trash2, Unlock, KeyRound } from "lucide-react";

import { useEffect, useState } from "react";

import { deleteUser, getUsers, lockUser, resetUserPassword, unlockUser } from "../../api/userApi";

import UserFormModal from "../../components/Users/UserFormModal/UserFormModal";

import "./Users.css";

export default function Users() {
	const [users, setUsers] = useState([]);
	const [loading, setLoading] = useState(true);

	const [search, setSearch] = useState("");
	const [status, setStatus] = useState("");

	const [page, setPage] = useState(1);
    const [showCreateModal, setShowCreateModal] = useState(false);

	const [userToEdit, setUserToEdit] = useState(null);

	const [pagination, setPagination] = useState({
		page: 1,
		limit: 10,
		total: 0,
		totalPages: 1,
	});

	const fetchUsers = async () => {
		try {
			setLoading(true);

			const response = await getUsers({
				page,
				limit: 10,
				search,
				status,
			});

			setUsers(response.data?.users || []);

			setPagination(
				response.data?.pagination || {
					page: 1,
					limit: 10,
					total: 0,
					totalPages: 1,
				},
			);
		} catch (error) {
			console.error("Failed to fetch users:", error);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		const timeout = setTimeout(() => {
			fetchUsers();
		}, 300);

		return () => clearTimeout(timeout);
	}, [search, status, page]);

	const handleSearchChange = (event) => {
		setSearch(event.target.value);
		setPage(1);
	};

	const handleStatusChange = (event) => {
		setStatus(event.target.value);
		setPage(1);
	};

	const handleLock = async (user) => {
		try {
			await lockUser(user.id, {
				reason: "Locked by administrator.",
			});

			await fetchUsers();
		} catch (error) {
			console.error("Failed to lock user:", error);
		}
	};

	const handleUnlock = async (user) => {
		try {
			await unlockUser(user.id);

			await fetchUsers();
		} catch (error) {
			console.error("Failed to unlock user:", error);
		}
	};

	const handleResetPassword = async (user) => {
		try {
			const response = await resetUserPassword(user.id);

			const temporaryPassword = response.data?.temporaryPassword;

			if (temporaryPassword) {
				window.alert(`Temporary password: ${temporaryPassword}`);
			}
		} catch (error) {
			console.error("Failed to reset password:", error);
		}
	};

	const handleDelete = async (user) => {
		const confirmed = window.confirm(`Delete user "${user.fullName}"?`);

		if (!confirmed) {
			return;
		}

		try {
			await deleteUser(user.id);

			await fetchUsers();
		} catch (error) {
			console.error("Failed to delete user:", error);
		}
	};

	const getStatusLabel = (user) => {
		if (user.isLocked) {
			return "Locked";
		}

		if (!user.isActive) {
			return "Inactive";
		}

		return "Active";
	};

	const getStatusClass = (user) => {
		if (user.isLocked) {
			return "locked";
		}

		if (!user.isActive) {
			return "inactive";
		}

		return "active";
	};

	return (
		<div className="users-page">
			<div className="users-heading">
				<div>
					<span className="users-eyebrow">ADMINISTRATION</span>

					<h1>Users</h1>

					<p>Manage staff accounts, permissions and account status.</p>
				</div>

				<button type="button" className="users-create-button" onClick={() => setShowCreateModal(true)}>
					<Plus size={17} />
					Add user
				</button>
			</div>

			<div className="users-toolbar">
				<div className="users-search">
					<Search size={18} />

					<input type="text" placeholder="Search users..." value={search} onChange={handleSearchChange} />
				</div>

				<select className="users-status-filter" value={status} onChange={handleStatusChange}>
					<option value="">All statuses</option>

					<option value="active">Active</option>

					<option value="inactive">Inactive</option>

					<option value="locked">Locked</option>
				</select>
			</div>

			<div className="users-table-wrapper">
				<table className="users-table">
					<thead>
						<tr>
							<th>USER</th>
							<th>POSITION</th>
							<th>DEPARTMENT</th>
							<th>STATUS</th>
							<th>ACTIONS</th>
						</tr>
					</thead>

					<tbody>
						{loading ? (
							<tr>
								<td colSpan="5" className="users-empty">
									Loading users...
								</td>
							</tr>
						) : users.length === 0 ? (
							<tr>
								<td colSpan="5" className="users-empty">
									No users found.
								</td>
							</tr>
						) : (
							users.map((user) => (
								<tr key={user.id}>
									<td>
										<div className="user-info">
											<div className="user-avatar">{user.fullName?.charAt(0)?.toUpperCase()}</div>

											<div>
												<strong>{user.fullName}</strong>

												<span>@{user.username}</span>

												<small>{user.email}</small>
											</div>
										</div>
									</td>

									<td>{user.position || "—"}</td>

									<td>{user.department || "—"}</td>

									<td>
										<span className={`user-status user-status-${getStatusClass(user)}`}>
											{getStatusLabel(user)}
										</span>
									</td>

									<td>
										<div className="user-actions">
											<button
												type="button"
												className="user-action-button"
												title="Edit user"
												onClick={() => setUserToEdit(user)}
											>
												<Edit3 size={16} />
											</button>

											{user.isLocked ? (
												<button
													type="button"
													className="user-action-button"
													title="Unlock user"
													onClick={() => handleUnlock(user)}
												>
													<Unlock size={16} />
												</button>
											) : (
												<button
													type="button"
													className="user-action-button"
													title="Lock user"
													onClick={() => handleLock(user)}
												>
													<Lock size={16} />
												</button>
											)}

											<button
												type="button"
												className="user-action-button"
												title="Reset password"
												onClick={() => handleResetPassword(user)}
											>
												<KeyRound size={16} />
											</button>

											<button
												type="button"
												className="user-action-button user-action-danger"
												title="Delete user"
												onClick={() => handleDelete(user)}
											>
												<Trash2 size={16} />
											</button>
										</div>
									</td>
								</tr>
							))
						)}
					</tbody>
				</table>
				{showCreateModal && <UserFormModal onClose={() => setShowCreateModal(false)} onSaved={fetchUsers} />}

				{userToEdit && (
					<UserFormModal user={userToEdit} onClose={() => setUserToEdit(null)} onSaved={fetchUsers} />
				)}
				{pagination.totalPages > 1 && (
					<div className="users-pagination">
						<button
							type="button"
							disabled={pagination.page <= 1}
							onClick={() => setPage((current) => current - 1)}
						>
							Previous
						</button>

						<span>
							Page {pagination.page} of {pagination.totalPages}
						</span>

						<button
							type="button"
							disabled={pagination.page >= pagination.totalPages}
							onClick={() => setPage((current) => current + 1)}
						>
							Next
						</button>
					</div>
				)}
			</div>
		</div>
	);
}
