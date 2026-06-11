import React, { useState } from "react";

function TodoApp() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const addTask = () => {
    if (task.trim() === "") return;

    if (editIndex !== null) {
      const updatedTodos = [...todos];
      updatedTodos[editIndex].text = task;

      setTodos(updatedTodos);
      setEditIndex(null);
    } else {
      setTodos([
        ...todos,
        {
          text: task,
          completed: false,
        },
      ]); 
    }

    setTask("");
  };

  const deleteTask = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  const editTask = (index) => {
    setTask(todos[index].text);
    setEditIndex(index);
  };

  return (
    <div>
      <h2>Todo App</h2>

      <input
        type="text"
        placeholder="Enter task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button onClick={addTask}>
        {editIndex !== null ? "Update" : "Add"}
      </button>

      {todos.map((item, index) => (
        <div key={index}>
          <p>{item.text}</p>

          <button onClick={() => editTask(index)}>
            Edit
          </button>

          <button onClick={() => deleteTask(index)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default TodoApp;