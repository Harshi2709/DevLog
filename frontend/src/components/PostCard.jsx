import API from "../services/api";

export default function PostCard({ post, onToggleImportant }) {
  const handleToggle = async () => {
    try {
      const res = await API.put(`/posts/${post.id}/important`);
      onToggleImportant(res.data);
    } catch {}
  };

  return (
    <div className={`post-card ${post.is_important ? "important" : ""}`}>
      <div className="card-header">
        <h4>{post.title}</h4>
        <button className="star-btn" onClick={handleToggle} title="Toggle important">
          {post.is_important ? "⭐" : "☆"}
        </button>
      </div>
      <p className="notes-preview">{post.notes?.slice(0, 120)}{post.notes?.length > 120 ? "..." : ""}</p>
      {post.github_link && (
        <a href={post.github_link} target="_blank" rel="noreferrer" className="github-link">
          🔗 GitHub
        </a>
      )}
      <div className="tags">
        {post.tags?.map(tag => <span key={tag} className="tag">#{tag}</span>)}
      </div>
      <small className="date">{new Date(post.created_at).toLocaleDateString()}</small>
    </div>
  );
}