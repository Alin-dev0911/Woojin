import {
	Image,
	Pencil,
	Plus,
	Search,
	Trash2,
} from "lucide-react";
import { useEffect, useState } from "react";

import {
	deleteProductApi,
	getProductsApi,
getProductDetailApi,
} from "../../api/productApi.js";

import {
	getCategoriesApi,
} from "../../api/categoryApi.js";

import ProductDeleteModal from "../../components/Products/ProductDeleteModal/ProductDeleteModal.jsx";
import ProductForm from "../../components/Products/ProductForm/ProductForm.jsx";

import "./Products.css";

export default function Products() {
	const [products, setProducts] = useState([]);
	const [categories, setCategories] =
		useState([]);

	const [search, setSearch] = useState("");
	const [type, setType] = useState("");
	const [category, setCategory] =
		useState("");

	const [loading, setLoading] =
		useState(true);

	const [error, setError] = useState("");

	const [formOpen, setFormOpen] =
		useState(false);

	const [selectedProduct, setSelectedProduct] =
		useState(null);

	const [deleteProduct, setDeleteProduct] =
		useState(null);

	const [deleting, setDeleting] =
		useState(false);

	const loadProducts = async () => {
		try {
			setLoading(true);
			setError("");

			const response =
				await getProductsApi({
					search:
						search.trim() || undefined,
					type: type || undefined,
					category:
						category || undefined,
					page: 1,
					limit: 50,
				});

			setProducts(
				response?.data?.products || [],
			);
		} catch (requestError) {
			setError(
				requestError.response?.data
					?.message ||
					"Unable to load products.",
			);
		} finally {
			setLoading(false);
		}
	};


	useEffect(() => {
    let cancelled = false;

    const loadCategories = async () => {
        try {
            const response = await getCategoriesApi();

            if (!cancelled) {
                setCategories(response.data?.categories || []);
            }
        } catch (error) {
            console.error("Load categories failed:", error);
        }
    };

    void loadCategories();

    return () => {
        cancelled = true;
    };
}, []);

	useEffect(() => {
		const timeout = setTimeout(() => {
			loadProducts();
		}, 300);

		return () => clearTimeout(timeout);
	}, [search, type, category]);

	const openCreate = () => {
		setSelectedProduct(null);
		setFormOpen(true);
	};

	const openEdit = (product) => {
		setSelectedProduct(product);
		setFormOpen(true);
	};

	const handleDelete = async () => {
		if (!deleteProduct) {
			return;
		}

		try {
			setDeleting(true);

			await deleteProductApi(
				deleteProduct.id,
			);

			setDeleteProduct(null);

			await loadProducts();
		} finally {
			setDeleting(false);
		}
	};
    const closeForm = () => {
	setFormOpen(false);
	setSelectedProduct(null);
};

const handleSuccess = async () => {
	await loadProducts();

	if (selectedProduct?.id) {
		try {
			const response =
				await getProductDetailApi(
					selectedProduct.id,
				);

			const updatedProduct =
				response?.data?.product;

			if (updatedProduct) {
				setSelectedProduct(
					updatedProduct,
				);
			}
		} catch {
			// List still refreshes even if detail refresh fails.
		}
	}
};

	return (
		<section className="products-page">
			<div className="products-heading flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
				<div>
					<p>Catalog</p>
					<h1>Products</h1>
					<span>
						Manage WooJin products and
						services.
					</span>
				</div>

				<button
					type="button"
					className="products-create"
					onClick={openCreate}
				>
					<Plus size={17} />
					Add Product
				</button>
			</div>

			<div className="products-toolbar grid grid-cols-1 gap-3 md:grid-cols-[1fr_180px_220px]">
				<div className="products-search">
					<Search size={17} />

					<input
						value={search}
						onChange={(event) =>
							setSearch(
								event.target.value,
							)
						}
						placeholder="Search products..."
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

				<select
					value={category}
					onChange={(event) =>
						setCategory(
							event.target.value,
						)
					}
				>
					<option value="">
						All categories
					</option>

					{categories.map(
						(item) => (
							<option
								key={item.id}
								value={item.id}
							>
								{item.name}
							</option>
						),
					)}
				</select>
			</div>

			<div className="products-table-card">
				{loading ? (
					<div className="products-state">
						Loading products...
					</div>
				) : error ? (
					<div className="products-state products-state--error">
						{error}
					</div>
				) : (
					<div className="products-table-wrapper">
						<table className="products-table">
							<thead>
								<tr>
									<th>Product</th>
									<th>Category</th>
									<th>Type</th>
									<th>Featured</th>
									<th>Status</th>
									<th />
								</tr>
							</thead>

							<tbody>
								{products.length ? (
									products.map(
										(product) => (
											<tr
												key={
													product.id
												}
											>
												<td>
													<div className="products-product">
														{product
															.thumbnail
															?.url ? (
															<img
																src={
																	product
																		.thumbnail
																		.url
																}
																alt={
																	product
																		.name
																}
															/>
														) : (
															<div>
																<Image
																	size={
																		18
																	}
																/>
															</div>
														)}

														<span>
															<strong>
																{
																	product.name
																}
															</strong>

															<small>
																{
																	product.slug
																}
															</small>
														</span>
													</div>
												</td>

												<td>
													{product
														.category
														?.name ||
														"—"}
												</td>

												<td>
													{
														product.type
													}
												</td>

												<td>
													{product.featured
														? "Yes"
														: "No"}
												</td>

												<td>
													<span
														className={`products-status ${
															product.isActive
																? "products-status--active"
																: ""
														}`}
													>
														{product.isActive
															? "Active"
															: "Inactive"}
													</span>
												</td>

												<td>
													<div className="products-actions">
														<button
															type="button"
															onClick={() =>
																openEdit(
																	product,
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
																setDeleteProduct(
																	product,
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
											colSpan="6"
											className="products-empty"
										>
											No products
											found.
										</td>
									</tr>
								)}
							</tbody>
						</table>
					</div>
				)}
			</div>

			<ProductForm
                key={
                    selectedProduct?.id
                        ? `${selectedProduct.id}-${selectedProduct.updatedAt}`
                        : "new-product"
                }
                open={formOpen}
                product={selectedProduct}
                categories={categories}
                onClose={closeForm}
                onSuccess={handleSuccess}
            />
			<ProductDeleteModal
				open={Boolean(deleteProduct)}
				product={deleteProduct}
				loading={deleting}
				onClose={() =>
					setDeleteProduct(null)
				}
				onConfirm={handleDelete}
			/>
		</section>
	);
}