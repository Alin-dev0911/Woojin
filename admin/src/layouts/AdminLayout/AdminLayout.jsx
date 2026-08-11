import { useState } from "react";
import { Outlet } from "react-router-dom";

import AdminHeader from "../../components/layout/AdminHeader/AdminHeader";
import AdminSidebar from "../../components/layout/AdminSidebar/AdminSidebar";

import "./AdminLayout.css";

export default function AdminLayout() {
	const [sidebarOpen, setSidebarOpen] = useState(false);

	return (
		<div className="admin-layout">
			<AdminSidebar
				open={sidebarOpen}
				onClose={() => setSidebarOpen(false)}
			/>

			<div className="admin-layout__main">
				<AdminHeader
					onMenuClick={() =>
						setSidebarOpen(true)
					}
				/>

				<main className="admin-layout__content">
					<Outlet />
				</main>
			</div>
		</div>
	);
}