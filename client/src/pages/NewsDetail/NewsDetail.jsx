import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import { getPublicPostDetail } from "../../api/postApi.js";

import "./NewsDetail.css";

export default function NewsDetail() {
	const { slug } = useParams();
	const navigate = useNavigate();

	const [post, setPost] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");

	useEffect(() => {
		window.scrollTo(0, 0);
	}, [slug]);

	useEffect(() => {
		let cancelled = false;

		const fetchPost = async () => {
			try {
				setLoading(true);
				setError("");

				const response = await getPublicPostDetail(slug);

				if (!cancelled) {
					setPost(response.data?.post || null);
				}
			} catch (requestError) {
				console.error("Failed to load post:", requestError);

				if (!cancelled) {
					setError("Article not found.");
				}
			} finally {
				if (!cancelled) {
					setLoading(false);
				}
			}
		};

		if (slug) {
			void fetchPost();
		}

		return () => {
			cancelled = true;
		};
	}, [slug]);

	if (loading) {
		return <div className="news-detail-state">Loading article...</div>;
	}

	if (error || !post) {
		return <div className="news-detail-state">{error || "Article not found."}</div>;
	}

	return (
		<main className="news-detail">
			<div
				className="
					news-detail__container
					w-full
					px-4
					sm:px-5
					md:px-6
					lg:px-8
				"
			>
				<header className="news-detail__header">
					<div className="news-detail__meta">
						<span>{post.businessArea || "GENERAL"}</span>

						{post.publishedAt && (
							<time>
								{new Date(post.publishedAt).toLocaleDateString("en-US", {
									month: "long",
									day: "numeric",
									year: "numeric",
								})}
							</time>
						)}
					</div>

					<h1>{post.title}</h1>

					{post.excerpt && <p>{post.excerpt}</p>}
				</header>

				{post.thumbnail?.url && (
					<div className="news-detail__hero">
						<img src={post.thumbnail.url} alt={post.thumbnail.alt || post.title} />
					</div>
				)}

				<article className="news-detail__content">{post.content}</article>

				{post.tags?.length > 0 && (
					<div className="news-detail__tags">
						{post.tags.map((tag) => (
							<span key={tag}>{tag}</span>
						))}
					</div>
				)}

				<div className="news-detail__back-wrap">
					<button type="button" className="product-detail__back" onClick={() => navigate(-1)}>
						<span className="product-detail__back-icon">
							<ArrowLeft size={17} strokeWidth={1.8} />
						</span>

						<span>Back</span>
					</button>
				</div>
			</div>
		</main>
	);
}
