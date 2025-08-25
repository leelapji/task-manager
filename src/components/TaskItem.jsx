function TaskItem({ task, toggleTask, deleteTask }) {
    return (
      <div className={`task-item ${task.completed ? "done" : ""}`}>
        <span>{task.text}</span>
        <div className="actions">
          <button
            className={task.completed ? "undo" : "complete"}
            onClick={() => toggleTask(task.id)}
          >
            {task.completed ? "Undo" : "Complete"}
          </button>
          <button className="delete" onClick={() => deleteTask(task.id)}>
            Delete
          </button>
        </div>
      </div>
    );
  }
  
  export default TaskItem;
  