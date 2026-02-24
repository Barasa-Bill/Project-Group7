const express = require('express');
const router = express.Router();
const { Student, Grade, Interest } = require('../models'); // make sure your models are correctly exported

// POST /api/students
// Save student, grades, interests and return recommendations
router.post('/', async (req, res) => {
    try {
        const { fullName, email, phone, subjects, grades, interests } = req.body;

        if (!fullName || !email) {
            return res.status(400).json({ error: 'Full name and email are required' });
        }

        // 1️⃣ Create student
        const student = await Student.create({ fullName, email, phone });

        // 2️⃣ Add grades
        for (let i = 0; i < subjects.length; i++) {
            await Grade.create({
                studentId: student.id,
                subject: subjects[i],
                grade: grades[i]
            });
        }

        // 3️⃣ Add interests
        for (const interest of interests) {
            await Interest.create({
                studentId: student.id,
                interest
            });
        }

        // 4️⃣ Placeholder recommendations
        const recommendations = {
            courses: [
                {
                    name: "Introduction to AI",
                    university: "University of Nairobi",
                    duration: "4 years",
                    requirement: "Minimum B in Mathematics",
                    description: "Learn the basics of AI, machine learning, and data science."
                }
            ],
            careers: [
                {
                    title: "AI Developer",
                    description: "Work on building intelligent systems and AI solutions.",
                    salary: "Ksh 200,000 – 400,000/month",
                    skills: "Python, Machine Learning, Data Analysis",
                    outlook: "High demand in tech industry"
                }
            ],
            resources: [
                {
                    type: "book",
                    title: "Artificial Intelligence: A Modern Approach",
                    description: "Comprehensive AI textbook.",
                    url: "https://aima.cs.berkeley.edu/"
                }
            ]
        };

        res.json({ studentId: student.id, recommendations });

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;