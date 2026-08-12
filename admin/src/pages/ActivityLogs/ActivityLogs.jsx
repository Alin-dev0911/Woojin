import { History, Search } from "lucide-react";

import { useEffect, useState } from "react";

import { getActivityLogs } from "../../api/activityLogApi";

import "./ActivityLogs.css";

export default function ActivityLogs() {
	const [logs, setLogs] = useState([]);
	const [loading, setLoading] = useState(true);

	const [search, setSearch] = useState("");

	const [module, setModule] = useState("");

	const [action, setAction] = useState("");

	const [page, setPage] = useState(1);

	const [pagination, setPagination] = useState({
		page: 1,
		limit: 20,
		totalItems: 0,
		totalPages: 1,
	});

	const fetchLogs = async () => {
		try {
			setLoading(true);

			const response = await getActivityLogs({
				page,
				limit: 20,
				search,
				module,
				action,
			});

			setLogs(response.data?.logs || []);

			setPagination(
				response.data?.pagination || {
					page: 1,
					limit: 20,
					totalItems: 0,
					totalPages: 1,
				},
			);
		} catch (error) {
			console.error("Failed to fetch activity logs:", error);

			setLogs([]);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		const timeout = setTimeout(() => {
			fetchLogs();
		}, 300);

		return () => clearTimeout(timeout);
	}, [search, module, action, page]);

	const handleSearchChange = (event) => {
		setSearch(event.target.value);
		setPage(1);
	};

	const handleModuleChange = (event) => {
		setModule(event.target.value);
		setPage(1);
	};

	const handleActionChange = (event) => {
		setAction(event.target.value);
		setPage(1);
	};

	const formatDateTime = (date) => {
		if (!date) {
			return "—";
		}

		return new Intl.DateTimeFormat("en-GB", {
			day: "2-digit",
			month: "2-digit",
			year: "numeric",
			hour: "2-digit",
			minute: "2-digit",
		}).format(new Date(date));
	};

	const formatValue = (value) => {
		if (!value) {
			return "—";
		}

		return value
			.replaceAll("_", " ")
			.toLowerCase()
			.replace(/\b\w/g, (char) => char.toUpperCase());
	};

	return (
		<div className="activity-logs-page">
			<div className="activity-logs-heading">
				<div>
					<span className="activity-logs-eyebrow">SYSTEM AUDIT</span>

					<h1>Activity Logs</h1>

					<p>Track administrative actions and changes across the system.</p>
				</div>

				<div className="activity-logs-icon">
					<History size={20} />
				</div>
			</div>

			<div className="activity-logs-toolbar">
				<div className="activity-logs-search">
					<Search size={18} />

					<input type="text" placeholder="Search activity..." value={search} onChange={handleSearchChange} />
				</div>

				<input
					type="text"
					className="activity-logs-filter"
					placeholder="Module"
					value={module}
					onChange={handleModuleChange}
				/>

				<input
					type="text"
					className="activity-logs-filter"
					placeholder="Action"
					value={action}
					onChange={handleActionChange}
				/>
			</div>

			<div className="activity-logs-table-wrapper">
				<table className="activity-logs-table">
					<thead>
						<tr>
							<th>USER</th>
							<th>MODULE</th>
							<th>ACTION</th>
							<th>DESCRIPTION</th>
							<th>IP ADDRESS</th>
							<th>TIME</th>
						</tr>
					</thead>

					<tbody>
						{loading ? (
							<tr>
								<td colSpan="6" className="activity-logs-empty">
									Loading activity logs...
								</td>
							</tr>
						) : logs.length === 0 ? (
							<tr>
								<td colSpan="6" className="activity-logs-empty">
									No activity logs found.
								</td>
							</tr>
						) : (
							logs.map((log) => (
								<tr key={log._id}>
									<td>
										<div className="activity-log-user">
											<div className="activity-log-avatar">
												{log.user?.fullName?.charAt(0)?.toUpperCase() || "?"}
											</div>

											<div>
												<strong>{log.user?.fullName || "Unknown user"}</strong>

												<span>{log.user?.username ? `@${log.user.username}` : "—"}</span>
											</div>
										</div>
									</td>

									<td>
										<span className="activity-log-module">{formatValue(log.module)}</span>
									</td>

									<td>
										<span
											className={`activity-log-action activity-log-action-${log.action
												?.toLowerCase()
												.replaceAll("_", "-")}`}
										>
											{formatValue(log.action)}
										</span>
									</td>

									<td>
										<div className="activity-log-description">{log.description || "—"}</div>
									</td>

									<td>
										<span className="activity-log-ip">{log.ipAddress || "—"}</span>
									</td>

									<td>{formatDateTime(log.createdAt)}</td>
								</tr>
							))
						)}
					</tbody>
				</table>

				{pagination.totalPages > 1 && (
					<div className="activity-logs-pagination">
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
