import { useState, useCallback } from "react";
import API from "../services/api";

export default function PostForm({ onPostCreated }) {
  const [form, setForm] = useState({
    title: "", notes: "", github_link: "", tags: "", is_important: false
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const payload = {
        ...form,
        tags: form.tags.split(",").map(t => t.trim()).filter(Boolean),
      };
      const res = await API.post("/posts", payload);
      onPostCreated(res.data);
      setForm({ title: "", notes: "", github_link: "", tags: "", is_important: false });
    } catch (err) {
      setError("Failed to save entry");
    } finally {
      setLoading(false);
    }
  }, [form, onPostCreated]);

  return (
    <div className="post-form-card">
      <h3>📝 New Entry</h3>
      {error && <p className="error">{error}</p>}
      <form onSubmit={handleSubmit}>
        <input placeholder="Topic title *" value={form.title}
          onChange={e => setForm({...form, title: e.target.value})} required />
        <textarea rows={5} placeholder="Detailed notes..."
          value={form.notes}
          onChange={e => setForm({...form, notes: e.target.value})} />
        <input placeholder="GitHub link" value={form.github_link}
          onChange={e => setForm({...form, github_link: e.target.value})} />
        <input placeholder="Tags (comma-separated)" value={form.tags}
          onChange={e => setForm({...form, tags: e.target.value})} />
        <label className="checkbox-label">
          <input type="checkbox" checked={form.is_important}
            onChange={e => setForm({...form, is_important: e.target.checked})} />
          Mark as Important ⭐
        </label>
        <button type="submit" disabled={loading}>
          {loading ? "Saving..." : "Save Entry"}
        </button>
      </form>
    </div>
  );
}