import { useEffect, useState } from "react";
import {
  getTodos,
  createTodo,
  updateTodoApi,
  deleteTodoApi,
} from "../services/todoApi";

export default function useTodos() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  /* FETCH */
  useEffect(() => {
    loadTodos();
  }, []);

  const loadTodos = async () => {
    setLoading(true);
    try {
      const data = await getTodos();
      setTodos(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  /* ADD */
  const addTodo = async (todo) => {
    setLoading(true);
    try {
      const newTodo = await createTodo(todo);
      setTodos((prev) => [newTodo, ...prev]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  /* UPDATE */
  const updateTodo = async (id, updated) => {
    setLoading(true);
    try {
      const updatedTodo = await updateTodoApi(id, updated);
      setTodos((prev) =>
        prev.map((t) => (t.id === id ? updatedTodo : t))
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  /* DELETE */
  const deleteTodo = async (id) => {
    setLoading(true);
    try {
      await deleteTodoApi(id);
      setTodos((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return {
    todos,
    loading,
    error,
    setError,
    addTodo,
    updateTodo,
    deleteTodo,
  };
}
