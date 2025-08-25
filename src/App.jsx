import { useState } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  const addTask = () => {
    if (!input.trim()) return;
    setTasks([...tasks, { id: Date.now(), text: input, done: false }]);
    setInput("");
  };


  const deleteTask = (id) => setTasks(tasks.filter(t => t.id !== id));

  return (
    <div className="app">
      <h2>Task Manager</h2>

      <div className="input">
        <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="New task..." />
        <button onClick={addTask}>Add</button>
      </div>

      <p>
        Total: {tasks.length} | Done: {tasks.filter(t => t.done).length}
      </p>

      <ul>
        {tasks.map((t) => (
          <li key={t.id} className={t.done ? "done" : ""}>
            <span onClick={() => toggleTask(t.id)}>{t.text}</span>
            <button onClick={() => deleteTask(t.id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
