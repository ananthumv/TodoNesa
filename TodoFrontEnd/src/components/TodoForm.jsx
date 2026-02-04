import { useState, useEffect } from "react";
import InputField from "./InputField";

export default function TodoForm({ onSubmit, todo, onCancel }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("Pending");
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (todo) {
      setTitle(todo.title);
      setDescription(todo.description || "");
      setStatus(todo.status);
      setTouched(false);
    }
  }, [todo]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched(true);
    if (!title.trim()) return;
    onSubmit({ title, description, status });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="
        mb-8 space-y-5
        rounded-2xl border border-gray-100
        bg-gradient-to-br from-white to-gray-50
        p-5 shadow-sm
      "
    >
      {/* Title */}
      <InputField
        label="Task Title"
        placeholder="What needs to be done?"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        error={touched && !title.trim() ? "Title is required" : ""}
      />

      {/* Description */}
      <InputField
        as="textarea"
        label="Description"
        placeholder="Add more details (optional)"
        rows={3}
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      {/* Status */}
      <div>
        <label className="block text-sm font-medium text-gray-600 mb-1">
          Status
        </label>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className={`
            w-full rounded-xl border px-4 py-2
            bg-white shadow-sm
            focus:outline-none focus:ring-4
            ${
              status === "Pending"
                ? "focus:ring-gray-200"
                : status === "In-Progress"
                ? "focus:ring-yellow-200"
                : "focus:ring-green-200"
            }
          `}
        >
          <option value="pending">Pending</option>
            <option value="in-progress">In-Progress</option>
            <option value="completed">Completed</option>
        </select>
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          className="
            flex-1 rounded-xl py-2.5 font-medium text-white
            bg-gradient-to-r from-blue-600 to-indigo-600
            hover:from-blue-700 hover:to-indigo-700
            active:scale-[0.98] transition
            shadow-md
          "
        >
          {todo ? "Update Task" : "Add Task"}
        </button>

        {todo && (
          <button
            type="button"
            onClick={onCancel}
            className="
              flex-1 rounded-xl py-2.5
              border border-gray-300
              text-gray-700
              hover:bg-gray-100 transition
            "
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
