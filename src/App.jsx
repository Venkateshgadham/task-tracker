import TaskList from "./components/TaskList";
import InsightsPanel from "./components/InsightsPanel";
import "./App.css";

export default function App() {
  return (
    <div className="app-container">
      <h1>📋 Task Tracker</h1>
      <InsightsPanel />
      <TaskList />
    </div>
  );
}
