import React, { useEffect, useState } from "react";
import { Spin } from "antd";
import "./App.css";
import "antd/dist/reset.css";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "./store";
import {
  addTodoAsync,
  clearCompletedAsync,
  fetchTodos,
  toggleTodoAsync,
  type Todo,
} from "./store/todosSlice";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import TodoFooter from "./components/TodoFooter";

const App: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const todos = useSelector((state: RootState) => state.todos.items);
  const status = useSelector((state: RootState) => state.todos.status);
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");

  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);

  const handleAdd = () => {
    if (!input.trim()) return;
    dispatch(addTodoAsync(input));
    setInput("");
  };

  const handleToggle = (todo: Todo) => {
    dispatch(toggleTodoAsync(todo));
  };

  const handleClearCompleted = () => {
    dispatch(clearCompletedAsync(todos));
  };

  const filteredTodos = todos.filter((todo) =>
    filter === "all"
      ? true
      : filter === "active"
      ? !todo.completed
      : todo.completed
  );

  const itemsLeft = todos.filter((todo) => !todo.completed).length;

  return (
    <div className="app">
      <h1
        style={{
          color: "#e6e6e6",
          fontWeight: 100,
          margin: 0,
          letterSpacing: "-1px",
        }}
      >
        Список задач
      </h1>
      <TodoInput
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onAdd={handleAdd}
      />

      {status === "loading" ? (
        <Spin />
      ) : (
        <TodoList
          todos={filteredTodos}
          onToggle={handleToggle}
          loading={false}
        />
      )}
      <TodoFooter
        itemsLeft={itemsLeft}
        filter={filter}
        setFilter={setFilter}
        onClearCompleted={handleClearCompleted}
      />
    </div>
  );
};

export default App;
