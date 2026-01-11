import { useEffect, useState } from "react";
import { getTasks, createTask } from "../services/api";

export default function Dashboard({ setPage }) {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const loadTasks = async () => {
    const data = await getTasks();
    setTasks(data.tasks || []);
  };

  const addTask = async () => {
    await createTask({ title });
    setTitle("");
    loadTasks();
  };

  useEffect(() => {
    loadTasks();
  }, []);

  return (
    <div className="p-6">
      <div className="flex justify-between mb-4">
        <h2 className="text-xl">My Tasks</h2>
        <button
          className="text-red-500"
          onClick={() => {
            localStorage.removeItem("token");
            setPage("login");
          }}
        >
          Logout
        </button>
      </div>

      <input
        className="border p-2 mr-2"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <button
        className="bg-blue-500 text-white px-3 py-2"
        onClick={addTask}
      >
        Add
      </button>

      <ul className="mt-4">
        {tasks.map((t) => (
          <li key={t._id} className="border p-2 mb-2">
            {t.title}
          </li>
        ))}
      </ul>
    </div>
  );
}
