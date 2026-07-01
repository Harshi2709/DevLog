import { useState, useEffect, useMemo, useCallback } from "react";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";
import { useDebounce } from "../hooks/useDebounce";
import PostCard from "../components/PostCard";
import PostForm from "../components/PostForm";
import ConsistencyTracker from "../components/ConsistencyTracker";
import StatsSection from "../components/StatsSection";
import Spinner from "../components/Spinner";

export default function Dashboard() {
  const { logout } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [visibleCount, setVisibleCount] = useState(9);

  const debouncedSearch = useDebounce(search);

  const fetchPosts = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams();
      if (debouncedSearch) params.append("q", debouncedSearch);
      if (filter === "important") params.append("filter", "important");
      if (filter === "recent") params.append("filter", "recent");
      const res = await API.get(`/posts?${params.toString()}`);
      setPosts(res.data);
    } catch {
      setError("Failed to load entries. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, filter]);

  useEffect(() => { fetchPosts(); }, [fetchPosts]);

  const handlePostCreated = useCallback((newPost) => {
    setPosts(prev => [newPost, ...prev]);
  }, []);

  const handleToggleImportant = useCallback((updated) => {
    setPosts(prev => prev.map(p => p.id === updated.id ? updated : p));
  }, []);

  const visiblePosts = useMemo(() => posts.slice(0, visibleCount), [posts, visibleCount]);

  return (
    <div className="dashboard">
      <header className="dash-header">
        <h1>DailyUpdates</h1>
        <button onClick={logout} className="logout-btn">Logout</button>
      </header>

      <StatsSection posts={posts} />
      <ConsistencyTracker posts={posts} />
      <PostForm onPostCreated={handlePostCreated} />

      <div className="controls">
        <input
          className="search-bar"
          placeholder="🔍 Search entries..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <div className="filter-btns">
          {["all", "important", "recent"].map(f => (
            <button key={f}
              className={`filter-btn ${filter === f ? "active" : ""}`}
              onClick={() => setFilter(f)}>
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {error && <p className="error">{error}</p>}
      {loading ? <Spinner /> : (
        <>
          <div className="posts-grid">
            {visiblePosts.map(post => (
              <PostCard key={post.id} post={post} onToggleImportant={handleToggleImportant} />
            ))}
            {posts.length === 0 && <p className="empty-state">No entries yet. Start logging! 💪</p>}
          </div>
          {visibleCount < posts.length && (
            <button className="load-more" onClick={() => setVisibleCount(c => c + 9)}>
              Load More
            </button>
          )}
        </>
      )}
    </div>
  );
}