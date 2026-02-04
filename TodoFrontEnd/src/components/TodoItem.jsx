import StatusIndicator from "./StatusIndicator";

export default function TodoItem({ todo, onEdit, onDelete }) {
  return (
    <div
      className="
        group bg-white border border-gray-200 rounded-2xl
        p-5 mb-4 shadow-sm
        hover:shadow-lg hover:-translate-y-0.5
        transition-all duration-200
      "
    >
      <div className="flex justify-between items-start gap-4">

        {/* Left */}
        <div className="flex-1">
          <h3
            className="
              text-lg font-semibold text-gray-900
              group-hover:text-blue-600 transition
            "
          >
            {todo.title}
          </h3>

          {todo.description && (
            <p className="text-sm text-gray-600 mt-2 whitespace-pre-line leading-relaxed">
              {todo.description}
            </p>
          )}

          <div className="mt-3">
            <StatusIndicator status={todo.status} />
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-2 opacity-90">
          <button
            onClick={() => onEdit(todo)}
            className="
              px-3 py-1.5 text-sm font-medium
              rounded-xl
              bg-blue-50 text-blue-600
              hover:bg-blue-100 hover:scale-105
              transition
            "
          >
            Edit
          </button>

          <button
            onClick={() => onDelete(todo.id)}
            className="
              px-3 py-1.5 text-sm font-medium
              rounded-xl
              bg-red-50 text-red-600
              hover:bg-red-100 hover:scale-105
              transition
            "
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
