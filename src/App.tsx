import React from "react";
import TodoList from "./components/ToDoList";
import "./App.css";

export interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

const App: React.FC = () => {
  const todos: Todo[] = [
    { id: 1, text: "Membuat aplikasi To-Do List", completed: false },
    { id: 2, text: "Explore untuk kerjakan tugas Checkpoint", completed: true },
    { id: 3, text: "Push ke GitHub", completed: false },
  ];

  return (
    <div className="app-container">
      <h1 className="app-title">To-Do List Day 1 ✅</h1>
      <TodoList todos={todos} />
    </div>
  );
};

export default App;