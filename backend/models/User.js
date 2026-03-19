const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db'); // Check karein ye path sahi hai

const User = sequelize.define('User', {
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    }
});

// ⚠️ SABSE ZARURI LINE: Iske bina doosri files ko findOne nahi milega
module.exports = User;