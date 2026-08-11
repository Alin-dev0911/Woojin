import { Bell, Menu } from "lucide-react";

import "./AdminHeader.css";

export default function AdminHeader({ onMenuClick }) {
	return (
		<header className="admin-header">
			<div className="admin-header__left">
				<button
					type="button"
					className="admin-header__menu"
					onClick={onMenuClick}
				>
					<Menu size={21} />
				</button>

				<div>
					<p>Administration</p>
					<h2>WooJin Global</h2>
				</div>
			</div>

			<div className="admin-header__right">
				<button
					type="button"
					className="admin-header__notification"
				>
					<Bell size={19} />
				</button>

				<div className="admin-header__user">
					<div className="admin-header__avatar">
						WA
					</div>

					<div className="admin-header__user-info">
						<strong>WooJin Admin</strong>
						<span>Administrator</span>
					</div>
				</div>
			</div>
		</header>
	);
}