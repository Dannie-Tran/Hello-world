import { useState } from "react";

function PostCard({ post, onLike }) {
  const [expanded, setExpanded] = useState(false);
  const isLongPost = post.content.length > 120;
  const isApiPost = String(post.id).startsWith("api-");

  console.log("Render PostCard:", post.id);

  return (
    <article className="post-card">
      <div className="post-meta">
        <div className="post-author-group">
          <strong>{post.author}</strong>
          {post.topic && <span className="post-topic">{post.topic}</span>}
          <span className={isApiPost ? "post-source source-api" : "post-source source-local"}>
            {isApiPost ? "API" : "Cục bộ"}
          </span>
        </div>
        <span className="post-time">{post.time}</span>
      </div>

      <p className="post-content">
        {expanded || !isLongPost
          ? post.content
          : post.content.slice(0, 120) + "..."}
      </p>

      {isLongPost && (
        <button
          type="button"
          className="btn-expand"
          onClick={() => setExpanded((v) => !v)}
        >
          {expanded ? "Thu gọn" : "Xem thêm"}
        </button>
      )}

      <div className="post-actions">
        <span className="like-count">{post.likes} lượt thích</span>
        <button
          type="button"
          className={post.liked ? "btn-like liked" : "btn-like"}
          onClick={() => onLike(post.id)}
        >
          {post.liked ? "❤️ Đã thích" : "♡ Thích"} ({post.likes})
        </button>
      </div>
    </article>
  );
}

export default PostCard;
