import React from "react";

function TaskItem({
  task,
  deleteTask,
  toggleComplete,
}) {
  return (
    <div className="task-item">
      <span
        style={{
          textDecoration: task.completed
            ? "line-through"
            : "none",
        }}
      >
        {task.text}
      </span>

      <div>
        <button
          onClick={() =>
            toggleComplete(task.id)
          }
        >
          ✓
        </button>

        <button
          onClick={() =>
            deleteTask(task.id)
          }
        >
          ✕
        </button>
      </div>
    </div>
  );
}

export default TaskItem;