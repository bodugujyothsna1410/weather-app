import React, { useState } from "react";

function TodoApp() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const addTask = () => {
    if (task.trim() === "") return;

    if (editIndex !== null) {
      // Update existing task
      const updatedTodos = [...todos];
      updatedTodos[editIndex] = task;
      setTodos(updatedTodos);
      setEditIndex(null);
    } else {
      // Add new task
      setTodos([...todos, task]);
    }

    setTask("");
  };

  const deleteTask = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  const editTask = (index) => {
    setTask(todos[index]); // put selected task into input
    setEditIndex(index);   // enable edit mode
  };

  return (
    <div>
      <h2>Todo App</h2>

      <input
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter task"
      />

      <button onClick={addTask}>
        {editIndex !== null ? "Update" : "Add"}
      </button>

      {todos.map((item, index) => (
        <div key={index}>
          <p>{item}</p>
          <button onClick={() => editTask(index)}>Edit</button>
          <button onClick={() => deleteTask(index)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default TodoApp;



































// import React, { useState, useEffect } from "react";

// function TodoApp() {
//   const [task, setTask] = useState("");
//   const [todos, setTodos] = useState([]);
//   const [filter, setFilter] = useState("all");
//   const [editId, setEditId] = useState(null);

//   // Load from LocalStorage
//   useEffect(() => {
//     const savedTodos = JSON.parse(localStorage.getItem("todos"));
//     if (savedTodos) {
//       setTodos(savedTodos);
//     }
//   }, []);

//   // Save to LocalStorage
//   useEffect(() => {
//     localStorage.setItem("todos", JSON.stringify(todos));
//   }, [todos]);

//   // Add Task
//   const addTask = () => {
//     if (task.trim() === "") return;

//     setTodos([
//       ...todos,
//       {
//         id: Date.now(), // ✅ unique id
//         text: task,
//         completed: false,
//       },
//     ]);

//     setTask("");
//   };

//   // Toggle Complete
//   const toggleComplete = (id) => {
//     const newTodos = todos.map((todo) =>
//       todo.id === id
//         ? { ...todo, completed: !todo.completed }
//         : todo
//     );
//     setTodos(newTodos);
//   };

//   // Delete Task
//   const deleteTask = (id) => {
//     setTodos(todos.filter((todo) => todo.id !== id));
//   };

//   // Start Edit
//   const startEdit = (id) => {
//     const selected = todos.find((todo) => todo.id === id);
//     setTask(selected.text);
//     setEditId(id);
//   };

//   // Update Task
//   const updateTask = () => {
//     const newTodos = todos.map((todo) =>
//       todo.id === editId ? { ...todo, text: task } : todo
//     );

//     setTodos(newTodos);
//     setTask("");
//     setEditId(null);
//   };

//   // Filter Logic
//   const filteredTodos = todos.filter((todo) => {
//     if (filter === "active") return !todo.completed;
//     if (filter === "completed") return todo.completed;
//     return true;
//   });

//   return (
//     <div style={{ textAlign: "center", marginTop: "30px" }}>
//       <h2>Advanced Todo App</h2>

//       {/* Input */}
//       <input
//         type="text"
//         value={task}
//         placeholder="Enter task"
//         onChange={(e) => setTask(e.target.value)}
//         style={{ padding: "6px", width: "220px" }}
//       />

//       <button
//         onClick={editId !== null ? updateTask : addTask}
//         style={{
//           marginLeft: "10px",
//           padding: "6px 12px",
//           backgroundColor: "green",
//           color: "white",
//           border: "none",
//           borderRadius: "5px",
//           cursor: "pointer",
//         }}
//       >
//         {editId !== null ? "Update" : "Add"}
//       </button>

//       {/* Filters */}
//       <div style={{ marginTop: "15px" }}>
//         <button onClick={() => setFilter("all")}>All</button>
//         <button onClick={() => setFilter("active")} style={{ marginLeft: "5px" }}>
//           Active
//         </button>
//         <button onClick={() => setFilter("completed")} style={{ marginLeft: "5px" }}>
//           Completed
//         </button>
//       </div>

//       {/* Todo List */}
//       <ul style={{ listStyle: "none", marginTop: "20px", padding: 0 }}>
//         {filteredTodos.map((todo) => (
//           <li key={todo.id} style={{ marginBottom: "10px" }}>
//             <span
//               onClick={() => toggleComplete(todo.id)}
//               style={{
//                 textDecoration: todo.completed ? "line-through" : "none",
//                 cursor: "pointer",
//                 marginRight: "10px",
//               }}
//             >
//               {todo.text}
//             </span>

//             <button
//               onClick={() => startEdit(todo.id)}
//               style={{
//                 marginRight: "5px",
//                 backgroundColor: "blue",
//                 color: "white",
//                 border: "none",
//                 padding: "5px 8px",
//                 borderRadius: "5px",
//                 cursor: "pointer",
//               }}
//             >
//               Edit
//             </button>

//             <button
//               onClick={() => deleteTask(todo.id)}
//               style={{
//                 backgroundColor: "red",
//                 color: "white",
//                 border: "none",
//                 padding: "5px 8px",
//                 borderRadius: "5px",
//                 cursor: "pointer",
//               }}
//             >
//               Delete
//             </button>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default TodoApp;