import { useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import Pagination from "./components/Pagination";
import Loader from "./components/Loader";
import ErrorModal from "./components/ErrorModal";
import useTodos from "./hooks/useTodos";

export default function App() {
  const {
    todos,
    loading,
    error,
    setError,
    addTodo,
    updateTodo,
    deleteTodo,
  } = useTodos();

  const [editingTodo, setEditingTodo] = useState(null);
  const [page, setPage] = useState(1);
  const [formKey, setFormKey] = useState(0);

  const limit = 5;

  const handleSubmit = (todo) => {
    if (editingTodo) {
      updateTodo(editingTodo.id, todo);
      setEditingTodo(null);
    } else {
      addTodo(todo);
      setPage(1);
    }
    setFormKey((k) => k + 1);
  };

  const totalPages = Math.ceil(todos.length / limit);
  const paginatedTodos = todos.slice(
    (page - 1) * limit,
    page * limit
  );

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-xl p-6">
        {/* HEADER */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900">
            TaskFlow
          </h1>
        </div>

        {/* MAIN */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* LEFT */}
          <div className="lg:col-span-2">
            <h2 className="text-lg font-semibold text-gray-800 mb-1">
              Task Board
            </h2>
            <p className="text-sm text-gray-500 mb-4">
              Organize your work. Stay in control.
            </p>

            {loading && <Loader />}

            <TodoList
              todos={paginatedTodos}
              onEdit={setEditingTodo}
              onDelete={deleteTodo}
            />

            <Pagination
              page={page}
              setPage={setPage}
              totalPages={totalPages}
            />
          </div>

          {/* RIGHT */}
          <div className="lg:col-span-1">
            <h2 className="text-lg font-semibold text-gray-800 mb-1">
              {editingTodo ? "Edit Task" : "Create Task"}
            </h2>
            <p className="text-sm text-gray-500 mb-4">
              {editingTodo
                ? "Update task details"
                : "Add a new task to your workflow"}
            </p>

            <TodoForm
              key={formKey}
              onSubmit={handleSubmit}
              todo={editingTodo}
              onCancel={() => setEditingTodo(null)}
            />
          </div>
        </div>
      </div>

      {error && (
        <ErrorModal
          message={error}
          onClose={() => setError(null)}
        />
      )}
    </div>
  );
}
