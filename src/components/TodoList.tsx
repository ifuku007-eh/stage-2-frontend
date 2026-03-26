import React, { useState } from "react";
import type { Todo } from "../App";

interface Props {
  todos: Todo[];
}

const TodoList: React.FC<Props> = ({ todos }) => {
  const [todoList, setTodoList] = useState<Todo[]>(todos);

  const toggleCompleted = (id: number) => {
    const updated = todoList.map((todo) =>
      todo.id === id
        ? { ...todo, completed: !todo.completed }
        : todo
    );
    setTodoList(updated);
  };

  return (
    <ul className="todo-list">
      {todoList.map((todo) => (
        <li
          key={todo.id}
          onClick={() => toggleCompleted(todo.id)}
          className={`todo-item ${todo.completed ? "completed" : ""}`}
        >
          {todo.text}
        </li>
      ))}
    </ul>
  );
};

export default TodoList;