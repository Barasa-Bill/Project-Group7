// models/Grade.js
const { DataTypes } = require('sequelize');
const sequelize = require('../db');
const Student = require('./Student');

const Grade = sequelize.define('Grade', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    studentId: { type: DataTypes.INTEGER, references: { model: Student, key: 'id' } },
    subject: { type: DataTypes.STRING, allowNull: false },
    grade: { type: DataTypes.STRING, allowNull: false }
}, { tableName: 'grades', timestamps: false });

module.exports = Grade;