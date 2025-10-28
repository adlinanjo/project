// src/components/TaskList.js
import React, { useEffect } from 'react';
import axios from 'axios';
import TaskItem from './TaskItem';

const API_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:5000'; // Fallback for development

function TaskList({ tasks, setTasks, fetchTasksFlag, setFetchTasksFlag }) {

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await axios.get(`${API_URL}/api/tasks`);
        setTasks(response.data);
      } catch (error) {
        console.error('Error fetching tasks:', error);
      }
    };
    fetchTasks();
  }, [fetchTasksFlag, setTasks]);

  return (
    <div className="task-list-container">
      <h2>Your Tasks</h2>
      {tasks.length === 0 ? (
        <p>No tasks found. Add some!</p>
      ) : (
        <ul className="task-list">
          {tasks.map((task) => (
            <TaskItem key={task._id} task={task} setFetchTasksFlag={setFetchTasksFlag} />
          ))}
        </ul>
      )}
    </div>
  );
}

export default TaskList;