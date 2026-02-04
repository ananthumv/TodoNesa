import TodoItem from "./TodoItem";

export default function TodoList({ todos, onEdit, onDelete }) {
  if (!todos.length)
    return <p className="text-center text-gray-500">No todos yet</p>;

  return (
    <div className="space-y-3">
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
