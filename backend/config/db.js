
const { Sequelize } = require('sequelize');
require('dotenv').config(); // <--- Ye line add karein sabse upar

const sequelize = new Sequelize(
    process.env.DB_NAME, 
    process.env.DB_USER, 
    process.env.DB_PASS, 
    {
        host: process.env.DB_HOST,
        dialect: 'mysql',
        logging: false // Console saaf rakhne ke liye
    }
);

const connectDB = async () => {
    try {
       await sequelize.authenticate();
       console.log('MySQL Connected... ✅');
    } catch (error) {
        console.error('Unable to connect to MySQL:', error);
    }
 };

 module.exports = { sequelize, connectDB };