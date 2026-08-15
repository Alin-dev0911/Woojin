import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import { getMeApi } from "../../api/authApi.js";

import AdminHeader from "../../components/layout/AdminHeader/AdminHeader";
import AdminSidebar from "../../components/layout/AdminSidebar/AdminSidebar";

import "./AdminLayout.css";

export default function AdminLayout() {
	const [sidebarOpen, setSidebarOpen] = useState(false);
	const [currentUser, setCurrentUser] = useState(null);
	useEffect(() => {
		const loadCurrentUser = async () => {
			try {
				const response = await getMeApi();

				setCurrentUser(response.data?.user || null);
			} catch (error) {
				console.error("Failed to load current user:", error);
			}
		};

		void loadCurrentUser();
	}, []);
	return (
		<div className="admin-layout">
			<AdminSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

			<div className="admin-layout__main">
				<AdminHeader
					onMenuClick={() => setSidebarOpen(true)}
					user={currentUser}
					onUserUpdated={setCurrentUser}
				/>

				<main className="admin-layout__content">
					<Outlet />
				</main>
			</div>
		</div>
	);
}
