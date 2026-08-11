import {
	LayoutDashboard,
	Package,
	Tags,
	Newspaper,
	MessageSquare,
	Users,
	History,
	LogOut,
	X,
} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";

import "./AdminSidebar.css";

const menuItems = [
	{
		label: "Dashboard",
		path: "/dashboard",
		icon: LayoutDashboard,
	},
	{
		label: "Products",
		path: "/products",
		icon: Package,
	},
	{
		label: "Categories",
		path: "/categories",
		icon: Tags,
	},
	{
		label: "News",
		path: "/news",
		icon: Newspaper,
	},
	{
		label: "Contacts",
		path: "/contacts",
		icon: MessageSquare,
	},
	{
		label: "Users",
		path: "/users",
		icon: Users,
	},
	{
		label: "Activity Logs",
		path: "/activity-logs",
		icon: History,
	},
];

export default function AdminSidebar({ open, onClose }) {
	const navigate = useNavigate();

	const handleLogout = () => {
		localStorage.removeItem("accessToken");
		navigate("/login", { replace: true });
	};

	return (
		<>
			{open && (
				<div
					className="admin-sidebar-overlay"
					onClick={onClose}
				/>
			)}

			<aside
				className={`admin-sidebar ${
					open ? "admin-sidebar--open" : ""
				}`}
			>
				<div className="admin-sidebar__brand">
					<div>
						<span>WOOJIN</span>
						<strong>ADMIN</strong>
					</div>

					<button
						className="admin-sidebar__close"
						onClick={onClose}
						type="button"
					>
						<X size={20} />
					</button>
				</div>

				<nav className="admin-sidebar__nav">
					<p className="admin-sidebar__label">
						WORKSPACE
					</p>

					{menuItems.map((item) => {
						const Icon = item.icon;

						return (
							<NavLink
								key={item.path}
								to={item.path}
								onClick={onClose}
								className={({ isActive }) =>
									`admin-sidebar__link ${
										isActive
											? "admin-sidebar__link--active"
											: ""
									}`
								}
							>
								<Icon size={19} />

								<span>{item.label}</span>
							</NavLink>
						);
					})}
				</nav>

				<div className="admin-sidebar__footer">
					<button
						type="button"
						onClick={handleLogout}
						className="admin-sidebar__logout"
					>
						<LogOut size={19} />
						<span>Sign out</span>
					</button>
				</div>
			</aside>
		</>
	);
}