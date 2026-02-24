// routes/recommendations.js
const express = require('express');
const router = express.Router();
const Grade = require('../models/Grade');
const Interest = require('../models/Interest');

router.get('/:studentId', async (req, res) => {
    try {
        const { studentId } = req.params;
        const grades = await Grade.findAll({ where: { studentId } });
        const interests = await Interest.findAll({ where: { studentId } });

        // Placeholder recommendation logic
        const recommendations = {
            courses: [
                { name: "Computer Science", university: "University X", duration: "4 years", requirement: "B+ in Math", description: "Learn algorithms & programming" }
            ],
            careers: [
                { title: "Software Engineer", description: "Develop applications", salary: "$50k-$120k", skills: "Coding, problem-solving", outlook: "High demand" }
            ],
            resources: [
                { type: "book", title: "Learn JS", description: "JavaScript guide", url: "https://example.com" }
            ]
        };

        res.json(recommendations);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;