import {
	Eye,
	Image,
	Pencil,
	Plus,
	Search,
	Trash2,
} from "lucide-react";
import {
	useEffect,
	useState,
} from "react";

import {
	deletePostApi,
	getPostDetailApi,
	getPostsApi,
} from "../../api/postApi.js";

import PostDeleteModal from "../../components/Posts/PostDeleteModal/PostDeleteModal.jsx";
import PostForm from "../../components/Posts/PostForm/PostForm.jsx";

import "./Posts.css";

export default function Posts() {
	const [posts, setPosts] =
		useState([]);

	const [search, setSearch] =
		useState("");

	const [status, setStatus] =
		useState("");

	const [loading, setLoading] =
		useState(true);

	const [error, setError] =
		useState("");

	const [formOpen, setFormOpen] =
		useState(false);

	const [
		selectedPost,
		setSelectedPost,
	] = useState(null);

	const [
		deleteTarget,
		setDeleteTarget,
	] = useState(null);

	const [deleting, setDeleting] =
		useState(false);

	const loadPosts = async () => {
		try {
			setLoading(true);
			setError("");

			const response =
				await getPostsApi({
					page: 1,
					limit: 50,

					search:
						search.trim() ||
						undefined,

					status:
						status ||
						undefined,
				});

			setPosts(
				response?.data?.posts ||
					[],
			);
		} catch (requestError) {
			setError(
				requestError.response?.data
					?.message ||
					"Unable to load posts.",
			);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		const timer = setTimeout(() => {
			void loadPosts();
		}, 250);

		return () =>
			clearTimeout(timer);
	}, [search, status]);

	const handleCreate = () => {
		setSelectedPost(null);
		setFormOpen(true);
	};

	const handleEdit = async (post) => {
		try {
			const response =
				await getPostDetailApi(
					post.id,
				);

			setSelectedPost(
				response?.data?.post ||
					post,
			);
		} catch {
			setSelectedPost(post);
		}

		setFormOpen(true);
	};

	const handleCloseForm = () => {
		setFormOpen(false);
		setSelectedPost(null);
	};

	const handleSaved = async () => {
		await loadPosts();
	};

	const handleDelete = async () => {
		if (!deleteTarget?.id) {
			return;
		}

		try {
			setDeleting(true);

			await deletePostApi(
				deleteTarget.id,
			);

			setDeleteTarget(null);

			await loadPosts();
		} catch (requestError) {
			setError(
				requestError.response?.data
					?.message ||
					"Unable to delete post.",
			);
		} finally {
			setDeleting(false);
		}
	};

	return (
		<section className="posts-page">
			<div className="posts-heading flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
				<div>
					<p>Content</p>

					<h1>News</h1>

					<span>
						Manage news, articles and
						WooJin announcements.
					</span>
				</div>

				<button
					type="button"
					className="posts-create"
					onClick={handleCreate}
				>
					<Plus size={17} />

					Add Post
				</button>
			</div>

			<div className="posts-toolbar grid grid-cols-1 gap-3 md:grid-cols-[1fr_210px]">
				<div className="posts-search">
					<Search size={17} />

					<input
						value={search}
						onChange={(event) =>
							setSearch(
								event.target.value,
							)
						}
						placeholder="Search posts..."
					/>
				</div>

				<select
					value={status}
					onChange={(event) =>
						setStatus(
							event.target.value,
						)
					}
				>
					<option value="">
						All statuses
					</option>

					<option value="DRAFT">
						Draft
					</option>

					<option value="PUBLISHED">
						Published
					</option>

					<option value="HIDDEN">
						Hidden
					</option>
				</select>
			</div>

			<div className="posts-table-card">
				{loading ? (
					<div className="posts-state">
						Loading posts...
					</div>
				) : error ? (
					<div className="posts-state posts-state--error">
						{error}
					</div>
				) : (
					<div className="posts-table-wrapper">
						<table className="posts-table">
							<thead>
								<tr>
									<th>
										Post
									</th>

									<th>
										Category
									</th>

									<th>
										Status
									</th>

									<th>
										Featured
									</th>

									<th>
										Views
									</th>

									<th>
										Published
									</th>

									<th />
								</tr>
							</thead>

							<tbody>
								{posts.length > 0 ? (
									posts.map(
										(post) => (
											<tr
												key={
													post.id
												}
											>
												<td>
													<div className="posts-post">
														{post
															.thumbnail
															?.url ? (
															<img
																src={
																	post
																		.thumbnail
																		.url
																}
																alt={
																	post
																		.thumbnail
																		.alt ||
																	post.title
																}
															/>
														) : (
															<div className="posts-post__placeholder">
																<Image
																	size={
																		17
																	}
																/>
															</div>
														)}

														<div className="posts-post__info">
															<strong>
																{
																	post.title
																}
															</strong>

															<span>
																{
																	post.slug
																}
															</span>
														</div>
													</div>
												</td>

												<td>
													{post.category ||
														"NEWS"}
												</td>

												<td>
													<span
														className={`posts-status posts-status--${post.status?.toLowerCase()}`}
													>
														{post.status ||
															"DRAFT"}
													</span>
												</td>

												<td>
													{post.featured
														? "Yes"
														: "No"}
												</td>

												<td>
													<div className="posts-views">
														<Eye
															size={
																14
															}
														/>

														{post.views ||
															0}
													</div>
												</td>

												<td>
													{post.publishedAt
														? new Date(
																post.publishedAt,
															).toLocaleDateString()
														: "—"}
												</td>

												<td>
													<div className="posts-actions">
														<button
															type="button"
															title="Edit"
															onClick={() =>
																handleEdit(
																	post,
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
															title="Delete"
															onClick={() =>
																setDeleteTarget(
																	post,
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
											colSpan="7"
											className="posts-empty"
										>
											No posts found.
										</td>
									</tr>
								)}
							</tbody>
						</table>
					</div>
				)}
			</div>

			<PostForm
				key={
					selectedPost?.id
						? `${selectedPost.id}-${selectedPost.updatedAt || "edit"}`
						: "new-post"
				}
				open={formOpen}
				post={selectedPost}
				onClose={
					handleCloseForm
				}
				onSuccess={
					handleSaved
				}
			/>

			<PostDeleteModal
				open={Boolean(
					deleteTarget,
				)}
				post={deleteTarget}
				loading={deleting}
				onClose={() =>
					setDeleteTarget(null)
				}
				onConfirm={
					handleDelete
				}
			/>
		</section>
	);
}