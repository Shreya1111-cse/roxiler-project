const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const db = require('./config/db');

// Load environment variables
dotenv.config();

const app = express();

// CORS Middleware
app.use(cors());

// Init Middleware
app.use(express.json({ extended: false }));

// Test DB Connection
db.getConnection()
  .then(connection => {
    console.log('🎉 MySQL Database connected successfully!');
    connection.release();
  })
  .catch(err => {
    console.error('Error connecting to MySQL: ', err.stack);
    process.exit(1);
  });

// Define Routes - Corrected to point to the 'api' subfolder and include all routes
app.get('/', (req, res) => res.send('API is running...'));
app.use('/api/auth', require('./routes/api/auth'));
app.use('/api/admin', require('./routes/api/admin'));
app.use('/api/owner', require('./routes/api/owner')); // <-- ADDED THIS LINE
app.use('/api/stores', require('./routes/api/stores')); // <-- ADDED THIS LINE

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => console.log(`Server is listening on port ${PORT}`));