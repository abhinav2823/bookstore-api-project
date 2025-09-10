require('dotenv').config();
const express = require('express');
const connectToDB = require('./database/db');
const bookRoutes = require('./routes/book-routes');

// create express app
const app = express();

// Add JSON Middleware
app.use(express.json());

// routes here
app.use('/api/books', bookRoutes);


// Start the server and connect to db
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is listening at port ${PORT}`);
    connectToDB();
})