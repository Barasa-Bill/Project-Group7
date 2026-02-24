// config/db.js
const { Sequelize } = require('sequelize');
require('dotenv').config({ path: './config.env' });

const sequelize = new Sequelize(
    process.env.DB_NAME,       // career_guidance_system
    process.env.DB_USER,       // root
    process.env.DB_PASSWORD,   // <-- matches your env variable
    {
        host: process.env.DB_HOST, // 127.0.0.1
        dialect: 'mysql',
        logging: false
    }
);

// Test connection
sequelize.authenticate()
    .then(() => console.log('✅ Database connected'))
    .catch(err => console.error('❌ DB connection failed:', err));

module.exports = sequelize;