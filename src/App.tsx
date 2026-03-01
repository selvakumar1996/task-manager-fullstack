import { useEffect, useState } from "react";
import axios from "axios";

type Task = {
  id: number;
  title: string;
  status: string;
};

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:8080/tasks")
      .then((res) => {
        setTasks(res.data.content);
      })
      .catch(() => {
        setError("Backend not reachable");
      });
  }, []);

  return (
    <div style={{ padding: 40 }}>
      <h1>Task Manager</h1>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            {task.title} — {task.status}
          </li>
        ))}
      </ul>
    </div>
  );
}