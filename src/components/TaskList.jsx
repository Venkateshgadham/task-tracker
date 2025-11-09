import { useEffect, useState } from "react";
import { getTasks, updateTask } from "../services/taskService";
import TaskForm from "./TaskForm";

export default function TaskList() {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    const data = await getTasks();
    setTasks(data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const toggleStatus = async (id, currentStatus) => {
    const newStatus = currentStatus === "Open" ? "Completed" : "Open";
    await updateTask(id, { status: newStatus });
    fetchTasks();
  };

  const handleTaskAdded = (newTask) => {
    setTasks((prev) => [newTask, ...prev]);
  };

  return (
    <div>
      <TaskForm onTaskAdded={handleTaskAdded} />

      <div className="task-list">
        <h3>All Tasks</h3>
        {tasks.length === 0 ? (
          <p>No tasks found</p>
        ) : (
          <ul>
            {tasks.map((t) => (
              <li key={t.id} className={t.status === "Completed" ? "done" : ""}>
                <div>
                  <strong>{t.title}</strong> <br />
                  <small>{t.priority} • Due: {t.due_date || "N/A"}</small>
                </div>
                <button onClick={() => toggleStatus(t.id, t.status)}>
                  {t.status === "Open" ? "Mark Done" : "Reopen"}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
