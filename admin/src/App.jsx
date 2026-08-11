import {
	Navigate,
	Route,
	Routes,
} from "react-router-dom";

import AdminLayout from "./layouts/AdminLayout/AdminLayout";
import Login from "./pages/Login/Login";
import Dashboard from "./pages/Dashboard/Dashboard";
import Products from "./pages/Products/Products";
import Categories from "./pages/Categories/Categories.jsx";
import Posts from "./pages/Posts/Posts.jsx";
import Contacts from "./pages/Contacts/Contacts.jsx";

function App() {
	return (
		<Routes>
			<Route path="/login" element={<Login />} />

			<Route element={<AdminLayout />}>
				<Route
					path="/dashboard"
					element={<Dashboard />}
				/>
				<Route
					path="/products"
					element={<Products />}
				/>
				<Route
					path="/categories"
					element={<Categories />}
				/>
				<Route
					path="/news"
					element={<Posts />}
				/>
				<Route
					path="/contacts"
					element={<Contacts />}
				/>
			</Route>

			<Route
				path="/"
				element={
					<Navigate
						to="/dashboard"
						replace
					/>
				}
			/>
		</Routes>


	);
}

export default App;