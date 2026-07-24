import React, { useState } from "react";
import { useTodo } from "../contexts/TodoContext";

function TodoItem({ todo }) {
  const [isTodoEditable, setIsTodoEditable] = useState(false);
  const [todoMsg, setTodoMsg] = useState(todo.todo);

  const { updateTodo, deleteTodo, toggleComplete } = useTodo();

  const editTodo = () => {
    if (!todoMsg.trim()) return;
    updateTodo(todo.id, { ...todo, todo: todoMsg.trim() });
    setIsTodoEditable(false);
  };

  const toggleCompleted = () => {
    toggleComplete(todo.id);
  };

  return (
    <div
      className={`todo-item todo-animate flex items-center gap-2 px-4 py-3 ${
        todo.completed ? "completed-item" : ""
      }`}
    >
      {/* Checkbox */}
      <input
        type="checkbox"
        className="todo-checkbox"
        checked={todo.completed}
        onChange={toggleCompleted}
      />

      {/* Todo text */}
      <input
        type="text"
        value={todoMsg}
        readOnly={!isTodoEditable}
        onChange={(e) => setTodoMsg(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && isTodoEditable) editTodo();
        }}
        className={`todo-text-input ${isTodoEditable ? "editable" : ""} ${
          todo.completed ? "completed-text" : ""
        }`}
      />

      {/* Edit / Save button */}
      <button
        className={`action-btn ${isTodoEditable ? "save-btn" : ""}`}
        title={isTodoEditable ? "Save" : "Edit"}
        onClick={() => {
          if (todo.completed) return;
          if (isTodoEditable) {
            editTodo();
          } else {
            setIsTodoEditable(true);
          }
        }}
        disabled={todo.completed}
      >
        {isTodoEditable ? "💾" : "✏️"}
      </button>

      {/* Delete button */}
      <button
        className="action-btn delete-btn"
        title="Delete"
        onClick={() => deleteTodo(todo.id)}
      >
        🗑️
      </button>
    </div>
  );
}

export default TodoItem;
