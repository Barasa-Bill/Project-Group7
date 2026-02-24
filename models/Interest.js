// models/Interest.js
const { DataTypes } = require('sequelize');
const sequelize = require('../db');
const Student = require('./Student');

const Interest = sequelize.define('Interest', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    studentId: { type: DataTypes.INTEGER, references: { model: Student, key: 'id' } },
    interest: { type: DataTypes.STRING, allowNull: false }
}, { tableName: 'interests', timestamps: false });

module.exports = Interest;
