import { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import { FaTrash, FaPlus } from "react-icons/fa";
import "react-toastify/dist/ReactToastify.css";
import IdleTimerComponent from "./components/IdleTimerComponent";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  const addTask = () => {
    if (!input.trim()) {
      toast.error("Поле не може бути порожнім!");
      return;
    }
    setTasks([...tasks, input]);
    setInput("");
    toast.success("Завдання додано ✅");
  };

  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
    toast.warning("Завдання видалено ⚠️");
  };

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-4">Task Manager</h1>

      <div className="flex gap-2 mb-4">
        <input
          type="text"
          className="border p-2 flex-1 rounded"
          placeholder="Введіть завдання..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded flex items-center gap-2"
          onClick={addTask}
        >
          <FaPlus /> Додати
        </button>
      </div>

      <ul>
        {tasks.map((task, i) => (
          <li
            key={i}
            className="flex justify-between items-center bg-gray-100 p-2 mb-2 rounded"
          >
            {task}
            <button
              className="text-red-500"
              onClick={() => deleteTask(i)}
            >
              <FaTrash />
            </button>
          </li>
        ))}
      </ul>

      <ToastContainer />
      <IdleTimerComponent />
    </div>
  );
}