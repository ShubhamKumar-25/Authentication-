const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { connectDB, sequelize } = require('./config/db');
dotenv.config();

const app = express();

// Middleware
app.use(express.json()); // JSON data parse karne ke liye
app.use(cors());         // Frontend-Backend connection ke liye

// Database Connection
sequelize.sync({ force: false }).then(() => {
    console.log("Database & Tables Synced!");
});
// Routes
app.use('/api/auth', require('./routes/auth'));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running on port ${PORT} 🚀`));