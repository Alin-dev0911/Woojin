import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import { getPublicPosts } from "../../../api/postApi.js";

import "./TradeNews.css";

export default function TradeNews() {
	const [posts, setPosts] = useState([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		let cancelled = false;

		const fetchPosts = async () => {
			try {
				setLoading(true);

				const response = await getPublicPosts({
					businessArea: "TRADE",
					page: 1,
					limit: 3,
				});
				if (!cancelled) {
					setPosts(response.data?.posts || []);
				}
			} catch (error) {
				console.error("Failed to load trade news:", error);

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

	const getThumbnail = (post) => post.thumbnail?.url || post.images?.[0]?.url || "/images/placeholder-news.jpg";

	return (
		<section className="trade-news">
			<div
				className="
					container
					mx-auto
					w-full
					px-4
					sm:px-5
					md:px-6
					lg:px-8
				"
			>
				<div className="trade-news__top">
					<div className="trade-news__heading">
						<span>LATEST INSIGHTS</span>

						<h2
							className="
								text-[28px]
								sm:text-[32px]
								md:text-[38px]
								lg:text-[44px]
							"
						>
							Trade News & Market Updates
						</h2>

						<p>
							Stay informed with the latest developments, market trends, and global trade opportunities.
						</p>
					</div>

					<Link to="/news" className="trade-news__view-all">
						View All News
						<ArrowUpRight size={17} />
					</Link>
				</div>

				{loading ? (
					<div className="trade-news__state">Loading news...</div>
				) : posts.length === 0 ? (
					<div className="trade-news__state">No trade news available.</div>
				) : (
					<div
						className="
							trade-news__grid
							grid
							grid-cols-1
							gap-6
							md:grid-cols-2
							lg:grid-cols-3
						"
					>
						{posts.map((post) => (
							<Link key={post.id || post._id} to={`/news/${post.slug}`} className="trade-news-card">
								<div className="trade-news-card__image">
									<img src={getThumbnail(post)} alt={post.title} loading="lazy" />
								</div>

								<div className="trade-news-card__content">
									<div className="trade-news-card__meta">
										<span>{post.category?.name || "Trade"}</span>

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

									<div className="trade-news-card__link">
										Read More
										<ArrowUpRight size={16} />
									</div>
								</div>
							</Link>
						))}
					</div>
				)}
			</div>
		</section>
	);
}
