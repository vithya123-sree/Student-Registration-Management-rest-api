require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const { verifyConnection } = require('./config/db');
const studentRoutes = require('./routes/students');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '..', 'public')));

app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'EduSphere API is running.',
    timestamp: new Date().toISOString()
  });
});

app.use('/api/students', studentRoutes);
app.use('/api/*', notFound);
app.use(errorHandler);

const PORT = Number(process.env.PORT || 8080);

// Start the HTTP server even if the database is temporarily unavailable.
// This allows Railway's health check and /api/health endpoint to respond.
app.listen(PORT, '0.0.0.0', () => {
  console.log(`✓ EduSphere running on port ${PORT}`);

  verifyConnection()
    .then(() => console.log('✓ MySQL database connected'))
    .catch((err) => {
      console.error('✗ MySQL connection failed:', err.message);
      console.error('Check Railway MYSQLHOST/MYSQLPORT/MYSQLUSER/MYSQLPASSWORD/MYSQLDATABASE variables.');
    });
});
