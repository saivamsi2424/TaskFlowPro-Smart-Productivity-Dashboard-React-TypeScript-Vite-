import { useState } from "react";
import ProgressTracker from "../ProgressTracker";

interface Task {
  id: number;
  title: string;
  completed: boolean;
  category: string;
  priority: string;
}

const TaskList = () => {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState<Task[]>([]);
  const [category, setCategory] = useState("Work");
  const [priority, setPriority] = useState("Medium");

  const completedCount = tasks.filter((t) => t.completed).length;

  const addTask = () => {
    if (!task.trim()) return;

    const newTask: Task = {
      id: Date.now(),
      title: task,
      completed: false,
      category,
      priority,
    };

    setTasks([...tasks, newTask]);
    setTask("");
  };

  const toggleTask = (id: number) => {
    setTasks(
      tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2 style={{ fontSize: "28px", fontWeight: "600" }}>
        Progress Calculation
      </h2>

      <ProgressTracker total={tasks.length} completed={completedCount} />

      <h2 style={{ fontSize: "28px", fontWeight: "600", marginTop: "40px" }}>
        Your Tasks
      </h2>

      <div style={{ marginTop: "20px", display: "flex", gap: "10px" }}>
        <input
          type="text"
          placeholder="Enter a task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
          style={{
            padding: "10px",
            width: "250px",
            borderRadius: "6px",
            border: "1px solid gray",
          }}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{
            padding: "10px",
            borderRadius: "6px",
            border: "1px solid gray",
          }}
        >
          <option value="Work">Work</option>
          <option value="Personal">Personal</option>
          <option value="Study">Study</option>
        </select>
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          style={{
            padding: "10px",
            borderRadius: "6px",
            border: "1px solid gray",
          }}
        >
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>

        <button
          onClick={addTask}
          style={{
            padding: "10px 18px",
            borderRadius: "6px",
            border: "none",
            backgroundColor: "#1d4ed8",
            color: "white",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          Add
        </button>
      </div>

      <div style={{ marginTop: "30px" }}>
        {tasks.length === 0 && (
          <p style={{ color: "gray" }}>No tasks added yet.</p>
        )}

        {tasks.map((t) => (
          <div
            key={t.id}
            style={{
              padding: "15px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "12px",
              backgroundColor: "#f8fafc",
              borderRadius: "10px",
              boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center" }}>
              <input
                type="checkbox"
                checked={t.completed}
                onChange={() => toggleTask(t.id)}
              />

              <span
                style={{
                  marginLeft: "10px",
                  textDecoration: t.completed ? "line-through" : "none",
                  color: t.completed ? "gray" : "black",
                  fontSize: "16px",
                }}
              >
                {t.title}
              </span>

              <span
                style={{
                  marginLeft: "15px",
                  padding: "4px 10px",
                  borderRadius: "12px",
                  backgroundColor:
                    t.category === "Work"
                      ? "#3b82f6"
                      : t.category === "Personal"
                        ? "#10b981"
                        : "#a855f7",
                  color: "white",
                  fontSize: "12px",
                }}
              >
                {t.category}
              </span>
              <span
                style={{
                  marginLeft: "10px",
                  padding: "4px 10px",
                  borderRadius: "12px",
                  backgroundColor:
                    t.priority === "High"
                      ? "#ef4444"
                      : t.priority === "Medium"
                        ? "#f59e0b"
                        : "#22c55e",
                  color: "white",
                  fontSize: "12px",
                }}
              >
                {t.priority}
              </span>
            </div>

            <button
              onClick={() => deleteTask(t.id)}
              style={{
                backgroundColor: "#ef4444",
                color: "white",
                border: "none",
                padding: "6px 10px",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TaskList;
