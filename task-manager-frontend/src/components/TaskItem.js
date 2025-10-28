// src/components/TaskItem.js
import React, { useState } from 'react';
import axios from 'axios';

const API_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:5000'; // Fallback for development

function TaskItem({ task, setFetchTasksFlag }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(task.title);
  const [editedDescription, setEditedDescription] = useState(task.description);
  const [editedStatus, setEditedStatus] = useState(task.status);

  const handleDelete = async () => {
    if (window.confirm(`Are you sure you want to delete "${task.title}"?`)) {
      try {
        await axios.delete(`${API_URL}/api/tasks/${task._id}`);
        setFetchTasksFlag(prev => !prev); // Trigger refresh
        alert('Task deleted successfully!');
      } catch (error) {
        console.error('Error deleting task:', error);
        alert('Failed to delete task.');
      }
    }
  };

  const handleToggleComplete = async () => {
    const newStatus = task.status === 'Completed' ? 'Pending' : 'Completed';
    try {
      await axios.put(`${API_URL}/api/tasks/${task._id}`, { status: newStatus });
      setFetchTasksFlag(prev => !prev); // Trigger refresh
      alert(`Task marked as ${newStatus}!`);
    } catch (error) {
      console.error('Error updating task status:', error);
      alert('Failed to update task status.');
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`${API_URL}/api/tasks/${task._id}`, {
        title: editedTitle,
        description: editedDescription,
        status: editedStatus,
      });
      setIsEditing(false);
      setFetchTasksFlag(prev => !prev); // Trigger refresh
      alert('Task updated successfully!');
    } catch (error) {
      console.error('Error updating task:', error);
      alert('Failed to update task.');
    }
  };

  return (
    <li className={`task-item ${task.status === 'Completed' ? 'completed' : ''}`}>
      {isEditing ? (
        <form className="edit-form" onSubmit={handleUpdate}>
          <input
            type="text"
            value={editedTitle}
            onChange={(e) => setEditedTitle(e.target.value)}
            required
          />
          <textarea
            value={editedDescription}
            onChange={(e) => setEditedDescription(e.target.value)}
          ></textarea>
          <select value={editedStatus} onChange={(e) => setEditedStatus(e.target.value)}>
            <option value="Pending">Pending</option>
            <option value="Completed">Completed</option>
          </select>
          <div className="actions">
             <button type="submit">Save</button>
             <button type="button" onClick={() => setIsEditing(false)}>Cancel</button>
          </div>
        </form>
      ) : (
        <>
          <h3>{task.title}</h3>
          {task.description && <p>{task.description}</p>}
          <p className="status">Status: {task.status}</p>
          <p className="created-at">Created: {new Date(task.createdAt).toLocaleDateString()}</p>
          <div className="actions">
            <button className="edit-btn" onClick={() => setIsEditing(true)}>Edit</button>
            <button className="delete-btn" onClick={handleDelete}>Delete</button>
            <button className="complete-btn" onClick={handleToggleComplete}>
              {task.status === 'Completed' ? 'Mark Pending' : 'Mark Completed'}
            </button>
          </div>
        </>
      )}
    </li>
  );
}

export default TaskItem;