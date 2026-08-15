import { useEffect, useState } from "react";

import { Link } from "react-router-dom";

import { getPublicPosts } from "../../../api/postApi.js";

import "./NewsEvents.css";

export default function NewsEvents() {
	const [newsItems, setNewsItems] = useState([]);

	const [loading, setLoading] = useState(true);

	useEffect(() => {
		let cancelled = false;

		const fetchNews = async () => {
			try {
				setLoading(true);

				const response = await getPublicPosts({
					page: 1,
					limit: 3,
				});

				if (!cancelled) {
					setNewsItems(response.data?.posts || []);
				}
			} catch (error) {
				console.error("Failed to load news:", error);

				if (!cancelled) {
					setNewsItems([]);
				}
			} finally {
				if (!cancelled) {
					setLoading(false);
				}
			}
		};

		void fetchNews();

		return () => {
			cancelled = true;
		};
	}, []);

	const getThumbnail = (post) => post.thumbnail?.url || "/images/placeholder-news.jpg";


	return (
		<section
			className="
				news-events
				px-5 py-16
				md:px-8 md:py-20
				lg:px-6 lg:py-24
			"
		>
			<div className="news-events-container">
				<div className="news-events-heading">
					<h2>News &amp; Events</h2>

					<p>Latest news, market insights and updates from WooJin Global.</p>
				</div>

				{loading ? (
					<div className="news-events-state">Loading news...</div>
				) : newsItems.length === 0 ? (
					<div className="news-events-state">No news available.</div>
				) : (
					<div
						className="
							news-events-grid
							grid
							grid-cols-1
							md:grid-cols-2
							lg:grid-cols-3
						"
					>
						{newsItems.map((item) => (
							<article className="news-card" key={item.id || item._id}>
								<Link to={`/news/${item.slug}`} className="news-card-image-wrap">
									<img
										src={getThumbnail(item)}
										alt={item.title}
										className="news-card-image"
										loading="lazy"
									/>

									{item.featured && <span className="news-card-featured">Featured</span>}
								</Link>

								<div className="news-card-body">
									<div className="news-card-meta">
										<span>{item.category || "NEWS"}</span>

										{item.publishedAt && (
											<time>
												{new Date(item.publishedAt).toLocaleDateString("en-US", {
													month: "short",
													day: "numeric",
													year: "numeric",
												})}
											</time>
										)}
									</div>

									<Link to={`/news/${item.slug}`} className="news-card-title">
										{item.title}
									</Link>

									{item.excerpt && <p className="news-card-excerpt">{item.excerpt}</p>}

									{item.tags?.length > 0 && (
										<div className="news-card-tags">
											{item.tags.slice(0, 3).map((tag) => (
												<span key={tag}>{tag}</span>
											))}
										</div>
									)}

									{/* <div className="news-card-author">
										<span className="news-card-avatar">
											{getAuthor(item).charAt(0).toUpperCase()}
										</span>

										<span>{getAuthor(item)}</span>
									</div> */}
								</div>
							</article>
						))}
					</div>
				)}

				{newsItems.length > 0 && (
					<div className="news-events-footer">
						<Link to="/news" className="news-events-view-all">
							View All News
							<span aria-hidden="true">→</span>
						</Link>
					</div>
				)}
			</div>
		</section>
	);
}
