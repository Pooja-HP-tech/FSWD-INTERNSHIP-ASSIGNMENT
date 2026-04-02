const express = require('express');
const connectDB = require('./config/db');

const app = express();

app.use(express.json());

// Connect DB
connectDB();

// Routes
const taskRoutes = require('./routes/taskRoutes');
app.use('/api/tasks', taskRoutes);  // better path

// Server
app.listen(3000, () => {
  console.log('Server running on port 3000');
});