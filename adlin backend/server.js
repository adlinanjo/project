// server.js
const express = require('express');
const dotenv = require('dotenv').config(); // Load environment variables
const connectDB = require('./config/db');
const taskRoutes = require('./routes/tasks');

// Connect to MongoDB
connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware to parse JSON bodies
app.use(express.json());

// Task routes
app.use('/api/tasks', taskRoutes);

// Basic route for testing
app.get('/', (req, res) => {
  res.send('Task Manager API is running...');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});