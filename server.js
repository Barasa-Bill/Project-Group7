const sequelize = require('./config/db'); // points to the Sequelize instance
const express = require('express');
const app = express();

app.use(express.json());

const studentsRoute = require('./routes/students'); // <-- added
app.use('/api/students', studentsRoute);            // <-- added

app.get('/', (req, res) => res.send('Hello World'));

const PORT = 5000;

app.listen(PORT, async () => {
    try {
        await sequelize.authenticate(); // tests DB connection
        console.log('✅ Database connected');
        console.log(`✅ Server running on port ${PORT}`);
    } catch (err) {
        console.error('❌ DB connection failed:', err);
    }
});