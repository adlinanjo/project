// src/components/TaskForm.js
import React, { useState } from 'react';
import axios from 'axios';

const API_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:5000'; // Fallback for development

function TaskForm({ setFetchTasksFlag }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/api/tasks`, { title, description });
      setTitle('');
      setDescription('');
      setFetchTasksFlag(prev => !prev); // Trigger task list refresh
      alert('Task added successfully!');
    } catch (error) {
      console.error('Error creating task:', error);
      alert('Failed to add task.');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add New Task</h2>
      <div>
        <label htmlFor="title">Title:</label>
        <input
          type="text"
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>
      <div>
        <label htmlFor="description">Description (Optional):</label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        ></textarea>
      </div>
      <button type="submit">Add Task</button>
    </form>
  );
}

export default TaskForm;