import React, { useState } from "react";
import { useTodo } from "../contexts/TodoContext";

function TodoForm() {
  const [todo, setTodo] = useState("");
  const { addTodo } = useTodo();

  const add = (e) => {
    e.preventDefault();
    if (!todo.trim()) return;
    addTodo({ todo: todo.trim(), completed: false });
    setTodo("");
  };

  return (
    <form onSubmit={add} className="add-form">
      <input
        type="text"
        placeholder="What needs to be done?"
        className="add-input"
        value={todo}
        onChange={(e) => setTodo(e.target.value)}
      />
      <button type="submit" className="add-btn">
        + Add
      </button>
    </form>
  );
}

export default TodoForm;
