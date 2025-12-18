import React, { useState } from 'react';
import './TaskManager.css';

export default function TaskManager() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim()) {
      setTasks([...tasks, task]);
      setTask('');
    }
  };

  return (
    <div className="task-manager">
      <div className="input-container">
        <input
          type="text"
          placeholder="Enter task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          className="task-input"
        />
        <button onClick={addTask} className="add-button">
          Add Task
        </button>
      </div>
      
      <div className="tasks-list">
        {tasks.map((taskItem, index) => (
          <div key={index} className="task-item">
            {taskItem}
          </div>
        ))}
      </div>
    </div>
  );
}