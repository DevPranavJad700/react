import { useEffect, useState } from "react";
import "./App.css";
import { TodoProvider } from "./contexts";
import { TodoForm, TodoItem } from "./components";

function App() {
  const [todos, setTodos] = useState([]);

  const addTodo = (todo) => {
    setTodos((prev) => [{ id: Date.now(), ...todo }, ...prev]);
  };

  const updateTodo = (id, todo) => {
    setTodos((prev) =>
      prev.map((prevTodo) => (prevTodo.id === id ? todo : prevTodo))
    );
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const toggleComplete = (id) => {
    setTodos((prev) =>
      prev.map((prevTodo) =>
        prevTodo.id === id
          ? { ...prevTodo, completed: !prevTodo.completed }
          : prevTodo
      )
    );
  };

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("todos"));
    if (saved && saved.length > 0) {
      setTodos(saved);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const completedCount = todos.filter((t) => t.completed).length;
  const totalCount = todos.length;

  return (
    <TodoProvider
      value={{ todos, addTodo, updateTodo, deleteTodo, toggleComplete }}
    >
      <div className="app-bg">
        {/* Floating orbs */}
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />

        {/* Main content */}
        <div
          style={{
            position: "relative",
            zIndex: 1,
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "24px 16px",
          }}
        >
          <div style={{ width: "100%", maxWidth: "580px" }}>
            {/* Header */}
            <div style={{ textAlign: "center", marginBottom: "32px" }}>
              <div style={{ fontSize: "2.5rem", marginBottom: "8px" }}>✅</div>
              <h1
                style={{
                  fontSize: "2rem",
                  fontWeight: 800,
                  background: "linear-gradient(135deg, #a78bfa, #60a5fa, #f472b6)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  margin: 0,
                  letterSpacing: "-0.5px",
                }}
              >
                My Todo List
              </h1>
              <p
                style={{
                  color: "rgba(255,255,255,0.4)",
                  fontSize: "0.9rem",
                  marginTop: "6px",
                }}
              >
                Stay organized. Get things done.
              </p>
            </div>

            {/* Card */}
            <div className="glass-card" style={{ padding: "28px" }}>
              {/* Add form */}
              <TodoForm />

              {/* Stats */}
              {totalCount > 0 && (
                <div className="stats-bar" style={{ marginTop: "20px" }}>
                  <div className="stat-chip">
                    Total: <span>{totalCount}</span>
                  </div>
                  <div className="stat-chip">
                    Done: <span>{completedCount}</span>
                  </div>
                  <div className="stat-chip">
                    Pending: <span>{totalCount - completedCount}</span>
                  </div>
                </div>
              )}

              {/* Todo list */}
              <div className="todos-list" style={{ marginTop: totalCount > 0 ? "0" : "20px" }}>
                {todos.length === 0 ? (
                  <div className="empty-state">
                    <span className="icon">🌟</span>
                    <p>No todos yet. Add one above!</p>
                  </div>
                ) : (
                  <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                    {todos.map((todo) => (
                      <TodoItem key={todo.id} todo={todo} />
                    ))}
                  </div>
                )}
              </div>

              {/* Progress bar */}
              {totalCount > 0 && (
                <div style={{ marginTop: "20px" }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: "0.75rem",
                      color: "rgba(255,255,255,0.4)",
                      marginBottom: "6px",
                    }}
                  >
                    <span>Progress</span>
                    <span>
                      {Math.round((completedCount / totalCount) * 100)}%
                    </span>
                  </div>
                  <div
                    style={{
                      background: "rgba(255,255,255,0.08)",
                      borderRadius: "99px",
                      height: "6px",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        height: "100%",
                        width: `${(completedCount / totalCount) * 100}%`,
                        background:
                          "linear-gradient(90deg, #8b5cf6, #3b82f6)",
                        borderRadius: "99px",
                        transition: "width 0.4s ease",
                      }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <p
              style={{
                textAlign: "center",
                color: "rgba(255,255,255,0.2)",
                fontSize: "0.75rem",
                marginTop: "20px",
              }}
            >
              Data saved locally in your browser
            </p>
          </div>
        </div>
      </div>
    </TodoProvider>
  );
}

export default App;
