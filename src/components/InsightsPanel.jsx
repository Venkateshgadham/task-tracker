import { useEffect, useState } from "react";
import { getInsights } from "../services/taskService";

export default function InsightsPanel() {
  const [insights, setInsights] = useState(null);

  const fetchInsights = async () => {
    const data = await getInsights();
    setInsights(data);
  };

  useEffect(() => {
    fetchInsights();
  }, []);

  if (!insights) return <p>Loading insights...</p>;

  return (
    <div className="insights">
      <h3>Insights</h3>
      <ul>
        <li>Total Tasks: {insights.totalTasks}</li>
        <li>Open Tasks: {insights.openTasks}</li>
        <li>Due Soon: {insights.dueSoon}</li>
      </ul>
    </div>
  );
}
