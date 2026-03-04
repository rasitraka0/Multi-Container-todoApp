require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const app = express();
const port = process.env.PORT;
app.use(express.json());
const url = process.env.MONGO_URL;
const todoRoutes = require('./routes/todos');
app.use('/todos', todoRoutes);
mongoose.connect(url);
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
