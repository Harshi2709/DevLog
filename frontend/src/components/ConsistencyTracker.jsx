import { useMemo } from "react";

export default function ConsistencyTracker({ posts }) {
  const last90Days = useMemo(() => {
  const days = [];
  const activeDates = new Set(
    posts.map(p => new Date(p.created_at).toDateString())
  );

  for (let i = 0; i < 90; i++) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push({
      date: d,
      active: activeDates.has(d.toDateString())
    });
  }

  return days;
}, [posts]);

  return (
    <div className="consistency-tracker">
      <h3>📅 90-Day Consistency</h3>
      <div className="grid-tracker">
        {last90Days.map(({ date, active }) => (
          <div
            key={date.toISOString()}
            className={`day-cell ${active ? "active" : ""}`}
            title={date.toDateString()}
          />
        ))}
      </div>
    </div>
  );
}