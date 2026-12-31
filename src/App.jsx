import { useState } from "react";
import './App.css';

export default function App(){
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [completedTasks, setCompletedTasks] = useState([]);

  function addTask() {
    if (task.trim() !== "") {
      setTasks([...tasks, task]);
      setTask("");
    }
  }
  function toggleTask(index) {
    if (completedTasks.includes(index)) {
      setCompletedTasks(completedTasks.filter((id) => id !== index));
    } else {
      setCompletedTasks([...completedTasks, index]);
    }
  }
  function deleteTask(index) {
  setTasks(tasks.filter((item, i) => i !== index));
}
  
  return (
    <div className = "todo-container">
      <h2>My To-Do List</h2>
      <div className = "input-section">
        <input
          type="text" placeholder="Enter your task" value={task} onChange={(e) => setTask(e.target.value)}
          onKeyDown={(e) => {
            if(e.key == "Enter"){
              addTask();
            }
          }}
        />
        <button onClick={addTask}>Add task</button>
      </div>
      <ul>
        {tasks.map((item, index) => (
          <li key={index} onClick={() => toggleTask(index)}
          style={{
            textDecoration: completedTasks.includes(index) ? "line-through" : "none", cursor: "pointer"
          }}
          >
            {item}
            <button onClick={(e) => {
              e.stopPropagation();
              deleteTask(index);
            }}
            className="del-btn"
            >
              x
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
