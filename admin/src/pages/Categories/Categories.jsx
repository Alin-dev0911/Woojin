import {
	Pencil,
	Plus,
	Search,
	Trash2,
} from "lucide-react";
import { useEffect, useState } from "react";

import {
	deleteCategoryApi,
	getCategoriesApi,
} from "../../api/categoryApi.js";

import CategoryDeleteModal from "../../components/Categories/CategoryDeleteModal/CategoryDeleteModal.jsx";
import CategoryForm from "../../components/Categories/CategoryForm/CategoryForm.jsx";

import "./Categories.css";

export default function Categories() {
	const [categories, setCategories] =
		useState([]);

	const [search, setSearch] = useState("");
	const [type, setType] = useState("");

	const [loading, setLoading] =
		useState(true);

	const [error, setError] = useState("");

	const [formOpen, setFormOpen] =
		useState(false);

	const [
		selectedCategory,
		setSelectedCategory,
	] = useState(null);

	const [
		deleteCategory,
		setDeleteCategory,
	] = useState(null);

	const [deleting, setDeleting] =
		useState(false);

	const loadCategories = async () => {
		try {
			setLoading(true);
			setError("");

			const response =
				await getCategoriesApi({
					search:
						search.trim() ||
						undefined,
					type: type || undefined,
				});

			setCategories(
				response?.data?.categories ||
					[],
			);
		} catch (requestError) {
			setError(
				requestError.response?.data
					?.message ||
					"Unable to load categories.",
			);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		const timer = setTimeout(() => {
			void loadCategories();
		}, 250);

		return () => clearTimeout(timer);
	}, [search, type]);

	const closeForm = () => {
		setFormOpen(false);
		setSelectedCategory(null);
	};

	const handleSuccess = async () => {
		await loadCategories();
	};

	const openCreate = () => {
		setSelectedCategory(null);
		setFormOpen(true);
	};

	const openEdit = (category) => {
		setSelectedCategory(category);
		setFormOpen(true);
	};

	const handleDelete = async () => {
		if (!deleteCategory?.id) {
			return;
		}

		try {
			setDeleting(true);

			await deleteCategoryApi(
				deleteCategory.id,
			);

			setDeleteCategory(null);

			await loadCategories();
		} finally {
			setDeleting(false);
		}
	};

	return (
		<section className="categories-page">
			<div className="categories-heading flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
				<div>
					<p>Catalog</p>
					<h1>Categories</h1>
					<span>
						Manage product categories.
					</span>
				</div>

				<button
					type="button"
					className="categories-create"
					onClick={openCreate}
				>
					<Plus size={17} />
					Add Category
				</button>
			</div>

			<div className="categories-toolbar grid grid-cols-1 gap-3 md:grid-cols-[1fr_200px]">
				<div className="categories-search">
					<Search size={17} />

					<input
						value={search}
						onChange={(event) =>
							setSearch(
								event.target.value,
							)
						}
						placeholder="Search categories..."
					/>
				</div>

				<select
					value={type}
					onChange={(event) =>
						setType(event.target.value)
					}
				>
					<option value="">
						All types
					</option>
					<option value="BEAUTY">
						Beauty
					</option>
					<option value="MEDICAL">
						Medical
					</option>
					<option value="TRADE">
						Trade
					</option>
				</select>
			</div>

			<div className="categories-table-card">
				{loading ? (
					<div className="categories-state">
						Loading categories...
					</div>
				) : error ? (
					<div className="categories-state categories-state--error">
						{error}
					</div>
				) : (
					<div className="categories-table-wrapper">
						<table className="categories-table">
							<thead>
								<tr>
									<th>Name</th>
									<th>Type</th>
									<th>Order</th>
									<th>Status</th>
									<th />
								</tr>
							</thead>

							<tbody>
								{categories.length ? (
									categories.map(
										(category) => (
											<tr
												key={
													category.id
												}
											>
												<td>
													<strong>
														{
															category.name
														}
													</strong>

													<small>
														{
															category.slug
														}
													</small>
												</td>

												<td>
													{
														category.type
													}
												</td>

												<td>
													{
														category.displayOrder
													}
												</td>

												<td>
													<span
														className={`categories-status ${
															category.isActive
																? "categories-status--active"
																: ""
														}`}
													>
														{category.isActive
															? "Active"
															: "Inactive"}
													</span>
												</td>

												<td>
													<div className="categories-actions">
														<button
															type="button"
															onClick={() =>
																openEdit(
																	category,
																)
															}
														>
															<Pencil
																size={
																	16
																}
															/>
														</button>

														<button
															type="button"
															onClick={() =>
																setDeleteCategory(
																	category,
																)
															}
														>
															<Trash2
																size={
																	16
																}
															/>
														</button>
													</div>
												</td>
											</tr>
										),
									)
								) : (
									<tr>
										<td
											colSpan="5"
											className="categories-empty"
										>
											No categories
											found.
										</td>
									</tr>
								)}
							</tbody>
						</table>
					</div>
				)}
			</div>

			<CategoryForm
				key={
					selectedCategory?.id ||
					"new-category"
				}
				open={formOpen}
				category={selectedCategory}
				onClose={closeForm}
				onSuccess={handleSuccess}
			/>

			<CategoryDeleteModal
				open={Boolean(deleteCategory)}
				category={deleteCategory}
				loading={deleting}
				onClose={() =>
					setDeleteCategory(null)
				}
				onConfirm={handleDelete}
			/>
		</section>
	);
}