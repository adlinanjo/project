// src/App.js
import React from 'react';
import './App.css'; // Keep the styling if you want to use it
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';

function App() {
  // State to hold tasks and trigger re-renders
  const [tasks, setTasks] = React.useState([]);
  // State to trigger re-fetching tasks after an action
  const [fetchTasksFlag, setFetchTasksFlag] = React.useState(false);

  return (
    <div className="App">
      <header className="App-header">
        <h1>Task Manager</h1>
      </header>
      <main>
        <TaskForm setFetchTasksFlag={setFetchTasksFlag} />
        <TaskList tasks={tasks} setTasks={setTasks} fetchTasksFlag={fetchTasksFlag} setFetchTasksFlag={setFetchTasksFlag} />
      </main>
    </div>
  );
}

export default App;