import { Bell, ChevronDown, Menu } from "lucide-react";

import { useEffect, useRef, useState } from "react";

import ProfileMenu from "../ProfileMenu/ProfileMenu.jsx";

import "./AdminHeader.css";

export default function AdminHeader({ onMenuClick, user, onUserUpdated }) {
	const [profileOpen, setProfileOpen] = useState(false);

	const profileRef = useRef(null);

	useEffect(() => {
		const handleClickOutside = (event) => {
			if (profileRef.current && !profileRef.current.contains(event.target)) {
				setProfileOpen(false);
			}
		};

		document.addEventListener("mousedown", handleClickOutside);

		return () => {
			document.removeEventListener("mousedown", handleClickOutside);
		};
	}, []);

	const displayName = user?.fullName || user?.username || "WooJin Admin";

	const roleName = user?.role?.name || user?.role || "Administrator";

	const avatarUrl = user?.avatar?.url || user?.avatar || "";

	const initials = displayName
		.split(" ")
		.filter(Boolean)
		.slice(0, 2)
		.map((word) => word.charAt(0))
		.join("")
		.toUpperCase();

	return (
		<header className="admin-header">
			<div className="admin-header__left">
				<button type="button" className="admin-header__menu" onClick={onMenuClick} aria-label="Open menu">
					<Menu size={21} />
				</button>

				<div>
					<p>Administration</p>
					<h2>WooJin Global</h2>
				</div>
			</div>

			<div className="admin-header__right">
				<button type="button" className="admin-header__notification" aria-label="Notifications">
					<Bell size={19} />
				</button>

				<div className="admin-header__profile" ref={profileRef}>
					<button
						type="button"
						className="admin-header__user"
						onClick={() => setProfileOpen((current) => !current)}
					>
						<div className="admin-header__avatar">
							{avatarUrl ? <img src={avatarUrl} alt={displayName} /> : <span>{initials}</span>}
						</div>

						<div className="admin-header__user-info">
							<strong>{displayName}</strong>
							<span>{roleName}</span>
						</div>

						<ChevronDown
							size={16}
							className={
								profileOpen
									? "admin-header__chevron admin-header__chevron--open"
									: "admin-header__chevron"
							}
						/>
					</button>

					{profileOpen && (
						<ProfileMenu user={user} onClose={() => setProfileOpen(false)} onUserUpdated={onUserUpdated} />
					)}
				</div>
			</div>
		</header>
	);
}
