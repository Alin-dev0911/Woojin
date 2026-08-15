import { useEffect, useMemo, useState } from "react";

import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

import { getPublicPosts } from "../../../api/postApi";

import "./NewsList.css";

const POSTS_PER_PAGE = 9;

export default function NewsList() {
	const [posts, setPosts] = useState([]);

	const [loading, setLoading] = useState(true);

	const [activeArea, setActiveArea] = useState("ALL");

	const [currentPage, setCurrentPage] = useState(1);

	useEffect(() => {
		let cancelled = false;

		const fetchPosts = async () => {
			try {
				setLoading(true);

				const response = await getPublicPosts({
					page: 1,
					limit: 100,
				});

				if (!cancelled) {
					setPosts(response.data?.posts || []);
				}
			} catch (error) {
				console.error("Failed to load news:", error);

				if (!cancelled) {
					setPosts([]);
				}
			} finally {
				if (!cancelled) {
					setLoading(false);
				}
			}
		};

		void fetchPosts();

		return () => {
			cancelled = true;
		};
	}, []);

	const filteredPosts = useMemo(() => {
		if (activeArea === "ALL") {
			return posts;
		}

		return posts.filter((post) => post.businessArea === activeArea);
	}, [posts, activeArea]);

	const totalPages = Math.max(Math.ceil(filteredPosts.length / POSTS_PER_PAGE), 1);

	useEffect(() => {
		if (currentPage > totalPages) {
			setCurrentPage(1);
		}
	}, [currentPage, totalPages]);

	const paginatedPosts = useMemo(() => {
		const start = (currentPage - 1) * POSTS_PER_PAGE;

		return filteredPosts.slice(start, start + POSTS_PER_PAGE);
	}, [filteredPosts, currentPage]);

	const handleAreaChange = (area) => {
		setActiveArea(area);
		setCurrentPage(1);
	};

	const handlePageChange = (page) => {
		setCurrentPage(page);

		window.scrollTo({
			top: document.querySelector(".news-list")?.offsetTop || 0,
			behavior: "smooth",
		});
	};

	const getThumbnail = (post) => post.thumbnail?.url || "/images/placeholder-news.jpg";

	return (
		<section className="news-list">
			<div
				className="
					news-list__container
					w-full
					px-4
					sm:px-5
					md:px-6
					lg:px-8
				"
			>
				<div className="news-list__top">
					<div className="news-list__heading">
						<span>LATEST STORIES</span>

						<h2
							className="
								text-[28px]
								sm:text-[32px]
								md:text-[36px]
								lg:text-[42px]
							"
						>
							Explore Our Latest Updates
						</h2>
					</div>

					<div className="news-list__filters">
						{["ALL", "GENERAL", "BEAUTY", "MEDICAL", "TRADE"].map((area) => (
							<button
								key={area}
								type="button"
								className={
									activeArea === area
										? "news-list__filter news-list__filter--active"
										: "news-list__filter"
								}
								onClick={() => handleAreaChange(area)}
							>
								{area === "ALL" ? "All" : area.charAt(0) + area.slice(1).toLowerCase()}
							</button>
						))}
					</div>
				</div>

				{loading ? (
					<div className="news-list__state">Loading news...</div>
				) : paginatedPosts.length === 0 ? (
					<div className="news-list__state">No news available.</div>
				) : (
					<>
						<div
							className="
								news-list__grid
								grid
								grid-cols-1
								gap-5
								sm:grid-cols-2
								lg:grid-cols-3
								lg:gap-6
							"
						>
							{paginatedPosts.map((post) => (
								<Link key={post.id || post._id} to={`/news/${post.slug}`} className="news-card">
									<div className="news-card__image">
										<img src={getThumbnail(post)} alt={post.title} loading="lazy" />
									</div>

									<div className="news-card__content">
										<div className="news-card__meta">
											<span>{post.businessArea || "GENERAL"}</span>

											{post.publishedAt && (
												<time>
													{new Date(post.publishedAt).toLocaleDateString("en-US", {
														month: "short",
														day: "numeric",
														year: "numeric",
													})}
												</time>
											)}
										</div>

										<h3>{post.title}</h3>

										{post.excerpt && <p>{post.excerpt}</p>}

										<div className="news-card__more">
											Read Article
											<ArrowUpRight size={16} />
										</div>
									</div>
								</Link>
							))}
						</div>

						{totalPages > 1 && (
							<div className="news-list__pagination">
								<button
									type="button"
									className="news-list__page-arrow"
									disabled={currentPage === 1}
									onClick={() => handlePageChange(currentPage - 1)}
								>
									‹
								</button>

								{Array.from(
									{
										length: totalPages,
									},
									(_, index) => index + 1,
								).map((page) => (
									<button
										key={page}
										type="button"
										className={
											currentPage === page
												? "news-list__page news-list__page--active"
												: "news-list__page"
										}
										onClick={() => handlePageChange(page)}
									>
										{page}
									</button>
								))}

								<button
									type="button"
									className="news-list__page-arrow"
									disabled={currentPage === totalPages}
									onClick={() => handlePageChange(currentPage + 1)}
								>
									›
								</button>
							</div>
						)}
					</>
				)}
			</div>
		</section>
	);
}
