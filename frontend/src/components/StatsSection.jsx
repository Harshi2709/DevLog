import { useMemo } from "react";

export default function StatsSection({ posts }) {
  const stats = useMemo(() => posts.reduce((acc, post) => {
    acc.total += 1;
    if (post.is_important) acc.important += 1;
    post.tags?.forEach(tag => {
      acc.tags[tag] = (acc.tags[tag] || 0) + 1;
    });
    return acc;
  }, { total: 0, important: 0, tags: {} }), [posts]);

  return (
    <div className="stats-section">
      <div className="stat-card">📚 <strong>{stats.total}</strong><span>Total Entries</span></div>
      <div className="stat-card">⭐ <strong>{stats.important}</strong><span>Important</span></div>
      <div className="stat-card">🏷️ <strong>{Object.keys(stats.tags).length}</strong><span>Unique Tags</span></div>
    </div>
  );
}