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
    ChevronDown,
} from "lucide-react";

import { NavLink, useLocation, useNavigate } from "react-router-dom";

import { useEffect, useState } from "react";

import { logoutApi } from "../../../api/authApi";

import { clearAuthStorage } from "../../../utils/authStorage";
import logoGold from "/logo.png";

import "./AdminSidebar.css";

const menuItems = [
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

const productSubmenu = [
	{
		label: "All Products",
		path: "/products",
	},
	{
		label: "Beauty",
		path: "/products?type=BEAUTY",
		type: "BEAUTY",
	},
	{
		label: "Medical",
		path: "/products?type=MEDICAL",
		type: "MEDICAL",
	},
	{
		label: "Trade",
		path: "/products?type=TRADE",
		type: "TRADE",
	},
];

const categorySubmenu = [
	{
		label: "All Categories",
		path: "/categories",
	},
	{
		label: "Beauty",
		path: "/categories?type=BEAUTY",
		type: "BEAUTY",
	},
	{
		label: "Medical",
		path: "/categories?type=MEDICAL",
		type: "MEDICAL",
	},
	{
		label: "Trade",
		path: "/categories?type=TRADE",
		type: "TRADE",
	},
];

export default function AdminSidebar({ open, onClose }) {
	const navigate = useNavigate();
	const location = useLocation();

	const [loggingOut, setLoggingOut] = useState(false);

	const [productsOpen, setProductsOpen] = useState(location.pathname === "/products");

	const [categoriesOpen, setCategoriesOpen] = useState(location.pathname === "/categories");

	const currentType = new URLSearchParams(location.search).get("type");

	const isProductPath = location.pathname === "/products";

	const isCategoryPath = location.pathname === "/categories";

	useEffect(() => {
		if (isProductPath) {
			setProductsOpen(true);
		}

		if (isCategoryPath) {
			setCategoriesOpen(true);
		}
	}, [isProductPath, isCategoryPath]);

	const isSubmenuActive = (item, pathname) => {
		if (location.pathname !== pathname) {
			return false;
		}

		if (!item.type) {
			return !currentType;
		}

		return currentType === item.type;
	};

	const handleLogout = async () => {
		if (loggingOut) {
			return;
		}

		try {
			setLoggingOut(true);

			await logoutApi();
		} catch (error) {
			console.error("Logout API failed:", error);
		} finally {
			clearAuthStorage();

			onClose?.();

			navigate("/login", {
				replace: true,
			});
		}
	};

	return (
		<>
			{open && <div className="admin-sidebar-overlay" onClick={onClose} />}

			<aside className={`admin-sidebar ${open ? "admin-sidebar--open" : ""}`}>
				<div className="admin-sidebar__brand">
					<div>
						<img src={logoGold} alt="Woojin Global" className="footer-logo" />
					</div>

					<button type="button" className="admin-sidebar__close" onClick={onClose}>
						<X size={20} />
					</button>
				</div>

				<nav className="admin-sidebar__nav">
					<p className="admin-sidebar__label">WORKSPACE</p>

					{/* DASHBOARD */}
					<NavLink
						to="/dashboard"
						onClick={onClose}
						className={({ isActive }) =>
							`admin-sidebar__link ${isActive ? "admin-sidebar__link--active" : ""}`
						}
					>
						<LayoutDashboard size={19} />

						<span>Dashboard</span>
					</NavLink>

					{/* PRODUCTS */}
					<div className="admin-sidebar__group">
						<button
							type="button"
							className={`admin-sidebar__link admin-sidebar__group-button ${
								isProductPath ? "admin-sidebar__link--active" : ""
							}`}
							onClick={() => setProductsOpen((current) => !current)}
						>
							<Package size={19} />

							<span>Products</span>

							<ChevronDown
								size={16}
								className={`admin-sidebar__chevron ${
									productsOpen ? "admin-sidebar__chevron--open" : ""
								}`}
							/>
						</button>

						<div className={`admin-sidebar__submenu ${productsOpen ? "admin-sidebar__submenu--open" : ""}`}>
							{productSubmenu.map((item) => (
								<NavLink
									key={item.path}
									to={item.path}
									onClick={onClose}
									className={`admin-sidebar__submenu-link ${
										isSubmenuActive(item, "/products") ? "admin-sidebar__submenu-link--active" : ""
									}`}
								>
									<span className="admin-sidebar__submenu-dot" />

									{item.label}
								</NavLink>
							))}
						</div>
					</div>

					{/* CATEGORIES */}
					<div className="admin-sidebar__group">
						<button
							type="button"
							className={`admin-sidebar__link admin-sidebar__group-button ${
								isCategoryPath ? "admin-sidebar__link--active" : ""
							}`}
							onClick={() => setCategoriesOpen((current) => !current)}
						>
							<Tags size={19} />

							<span>Categories</span>

							<ChevronDown
								size={16}
								className={`admin-sidebar__chevron ${
									categoriesOpen ? "admin-sidebar__chevron--open" : ""
								}`}
							/>
						</button>

						<div
							className={`admin-sidebar__submenu ${categoriesOpen ? "admin-sidebar__submenu--open" : ""}`}
						>
							{categorySubmenu.map((item) => (
								<NavLink
									key={item.path}
									to={item.path}
									onClick={onClose}
									className={`admin-sidebar__submenu-link ${
										isSubmenuActive(item, "/categories")
											? "admin-sidebar__submenu-link--active"
											: ""
									}`}
								>
									<span className="admin-sidebar__submenu-dot" />

									{item.label}
								</NavLink>
							))}
						</div>
					</div>

					{/* OTHER MENU */}
					{menuItems.map((item) => {
						const Icon = item.icon;

						return (
							<NavLink
								key={item.path}
								to={item.path}
								onClick={onClose}
								className={({ isActive }) =>
									`admin-sidebar__link ${isActive ? "admin-sidebar__link--active" : ""}`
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
						disabled={loggingOut}
					>
						<LogOut size={19} />

						<span>{loggingOut ? "Signing out..." : "Sign out"}</span>
					</button>
				</div>
			</aside>
		</>
	);
}
