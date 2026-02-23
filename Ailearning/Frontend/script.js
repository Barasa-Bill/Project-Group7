document.addEventListener('DOMContentLoaded', function() {
    // ============================================
    // UI Navigation
    // ============================================
    const landing = document.getElementById('landing-section');
    const formSection = document.getElementById('form-section');
    const resultsSection = document.getElementById('results-section');
    
    function showSection(section) {
        landing.classList.add('hidden');
        formSection.classList.add('hidden');
        resultsSection.classList.add('hidden');
        section.classList.remove('hidden');
    }

    document.getElementById('home-link').addEventListener('click', (e) => {
        e.preventDefault();
        showSection(landing);
    });

    document.getElementById('form-link').addEventListener('click', (e) => {
        e.preventDefault();
        showSection(formSection);
    });

    document.getElementById('hero-btn').addEventListener('click', (e) => {
        e.preventDefault();
        showSection(formSection);
    });

    document.getElementById('backToFormBtn').addEventListener('click', (e) => {
        e.preventDefault();
        showSection(formSection);
    });

    // ============================================
    // Subjects & Grades Management
    // ============================================
    const gradesContainer = document.getElementById('grades-container');
    const addGradeBtn = document.getElementById('add-grade-btn');

    // Subject options (these would come from database in production)
    const subjectOptions = [
        'Mathematics', 'Physics', 'Chemistry', 'Biology', 'Computer Science',
        'English', 'History', 'Geography', 'Art', 'Economics', 'Business Studies',
        'Kiswahili', 'French', 'German', 'Music', 'Physical Education'
    ];

    function createGradeRow(subject = '', grade = '') {
        const row = document.createElement('div');
        row.className = 'grade-group';
        
        let subjectOptionsHtml = '<option value="">-- Select Subject --</option>';
        subjectOptions.forEach(s => {
            subjectOptionsHtml += `<option value="${s}" ${subject === s ? 'selected' : ''}>${s}</option>`;
        });

        row.innerHTML = `
            <select class="subject-select" required>
                ${subjectOptionsHtml}
            </select>
            <select class="grade-select" required>
                <option value="">Grade</option>
                <option value="A" ${grade === 'A' ? 'selected' : ''}>A</option>
                <option value="B" ${grade === 'B' ? 'selected' : ''}>B</option>
                <option value="C" ${grade === 'C' ? 'selected' : ''}>C</option>
                <option value="D" ${grade === 'D' ? 'selected' : ''}>D</option>
                <option value="E" ${grade === 'E' ? 'selected' : ''}>E</option>
            </select>
            <button class="remove-btn" type="button"><i class="fas fa-times"></i></button>
        `;

        row.querySelector('.remove-btn').addEventListener('click', () => row.remove());
        return row;
    }

    // Add initial empty row
    gradesContainer.appendChild(createGradeRow());

    addGradeBtn.addEventListener('click', () => {
        gradesContainer.appendChild(createGradeRow());
    });

    // ============================================
    // Interests Management
    // ============================================
    const interestsArea = document.getElementById('interests-area');
    const newInterestInput = document.getElementById('new-interest');
    const addInterestBtn = document.getElementById('add-interest-btn');
    
    let interests = [];

    function renderInterestTags() {
        interestsArea.innerHTML = '';
        interests.forEach(interest => {
            const tag = document.createElement('span');
            tag.className = 'interest-tag';
            tag.innerHTML = `${interest} <i class="fas fa-times-circle"></i>`;
            tag.querySelector('i').addEventListener('click', () => {
                interests = interests.filter(i => i !== interest);
                renderInterestTags();
            });
            interestsArea.appendChild(tag);
        });
    }

    addInterestBtn.addEventListener('click', () => {
        const value = newInterestInput.value.trim();
        if (value && !interests.includes(value)) {
            interests.push(value);
            renderInterestTags();
            newInterestInput.value = '';
        }
    });

    // Allow Enter key for interests
    newInterestInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            addInterestBtn.click();
        }
    });

    // ============================================
    // FORM SUBMISSION - READY FOR REAL API
    // ============================================
    const submitBtn = document.getElementById('submitFormBtn');
    const loadingIndicator = document.getElementById('loadingIndicator');
    const resultsContainer = document.getElementById('resultsContainer');
    const errorMessage = document.getElementById('errorMessage');
    const resultsStudentName = document.getElementById('resultsStudentName');
    const saveResultsBtn = document.getElementById('saveResultsBtn');

    submitBtn.addEventListener('click', async (e) => {
        e.preventDefault();

        // Validate form
        const fullName = document.getElementById('fullName').value.trim();
        const email = document.getElementById('email').value.trim();

        if (!fullName || !email) {
            alert('Please fill in your name and email');
            return;
        }

        // Collect subject data
        const gradeRows = document.querySelectorAll('.grade-group');
        const subjects = [];
        const grades = [];
        
        gradeRows.forEach(row => {
            const subject = row.querySelector('.subject-select').value;
            const grade = row.querySelector('.grade-select').value;
            if (subject && grade) {
                subjects.push(subject);
                grades.push(grade);
            }
        });

        if (subjects.length === 0) {
            alert('Please add at least one subject with grade');
            return;
        }

        // Prepare data for API
        const studentData = {
            fullName: fullName,
            email: email,
            phone: document.getElementById('phone').value.trim(),
            subjects: subjects,
            grades: grades,
            interests: interests,
            timestamp: new Date().toISOString()
        };

        console.log('Student Data Ready for API:', studentData);

        // Show loading
        loadingIndicator.classList.remove('hidden');
        submitBtn.disabled = true;
        errorMessage.classList.add('hidden');

        try {
            // ============================================
            // TODO: REPLACE WITH YOUR REAL API ENDPOINT
            // ============================================
            // Example API call structure:
            /*
            const response = await fetch('https://your-api.com/recommendations', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(studentData)
            });

            if (!response.ok) {
                throw new Error('API request failed');
            }

            const recommendations = await response.json();
            */

            // ============================================
            // PLACEHOLDER - REMOVE WHEN API IS READY
            // ============================================
            // Simulating API delay - DELETE THIS WHEN CONNECTING TO REAL API
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            // This is just a STRUCTURE EXAMPLE - REPLACE WITH REAL API RESPONSE
            const recommendations = {
                courses: [
                    {
                        name: "Course Name",
                        university: "University Name",
                        duration: "4 years",
                        requirement: "Minimum grade requirement",
                        description: "Course description"
                    }
                ],
                careers: [
                    {
                        title: "Career Title",
                        description: "Career description",
                        salary: "Average salary range",
                        skills: "Required skills",
                        outlook: "Growth outlook"
                    }
                ],
                resources: [
                    {
                        type: "book/video/course",
                        title: "Resource Title",
                        description: "Resource description",
                        url: "https://example.com"
                    }
                ]
            };
            // ============================================
            // END PLACEHOLDER
            // ============================================

            // Update student name in results
            resultsStudentName.textContent = fullName;

            // Render recommendations
            renderRecommendations(recommendations);

            // Show results section
            showSection(resultsSection);

        } catch (error) {
            console.error('Error getting recommendations:', error);
            errorMessage.classList.remove('hidden');
        } finally {
            loadingIndicator.classList.add('hidden');
            submitBtn.disabled = false;
        }
    });

    // ============================================
    // RENDER RECOMMENDATIONS (Works with real API data)
    // ============================================
    function renderRecommendations(data) {
        resultsContainer.innerHTML = '';

        // Courses Card
        if (data.courses && data.courses.length > 0) {
            const coursesCard = document.createElement('div');
            coursesCard.className = 'result-card';
            coursesCard.innerHTML = `
                <h2><i class="fas fa-university"></i> Recommended Courses</h2>
                ${data.courses.map(course => `
                    <div class="result-item">
                        <h3>${course.name}</h3>
                        <p><strong>${course.university}</strong> · ${course.duration}</p>
                        <p>${course.description || ''}</p>
                        <p style="color:#2563eb;">Requirement: ${course.requirement || 'See university'}</p>
                    </div>
                `).join('')}
            `;
            resultsContainer.appendChild(coursesCard);
        }

        // Careers Card
        if (data.careers && data.careers.length > 0) {
            const careersCard = document.createElement('div');
            careersCard.className = 'result-card';
            careersCard.innerHTML = `
                <h2><i class="fas fa-briefcase"></i> Career Paths</h2>
                ${data.careers.map(career => `
                    <div class="result-item">
                        <h3>${career.title}</h3>
                        <p>${career.description || ''}</p>
                        <p><strong>Salary:</strong> ${career.salary || 'Varies'}</p>
                        <p><strong>Skills:</strong> ${career.skills || 'See description'}</p>
                    </div>
                `).join('')}
            `;
            resultsContainer.appendChild(careersCard);
        }

        // Resources Card
        if (data.resources && data.resources.length > 0) {
            const resourcesCard = document.createElement('div');
            resourcesCard.className = 'result-card';
            resourcesCard.innerHTML = `
                <h2><i class="fas fa-book"></i> Learning Resources</h2>
                ${data.resources.map(resource => `
                    <div class="result-item">
                        <h3>${resource.title} <span style="font-size:0.8rem;color:#64748b;">(${resource.type})</span></h3>
                        <p>${resource.description || ''}</p>
                        ${resource.url ? `<a href="${resource.url}" target="_blank" style="color:#2563eb;">Access Resource →</a>` : ''}
                    </div>
                `).join('')}
            `;
            resultsContainer.appendChild(resourcesCard);
        }

        // No results fallback
        if (resultsContainer.children.length === 0) {
            resultsContainer.innerHTML = `
                <div class="result-card" style="grid-column:1/-1; text-align:center;">
                    <i class="fas fa-robot" style="font-size:3rem; color:#2563eb; margin-bottom:20px;"></i>
                    <h3>No recommendations yet</h3>
                    <p>Your AI recommendations will appear here once processed.</p>
                </div>
            `;
        }
    }

    // ============================================
    // Save Results (Ready for backend integration)
    // ============================================
    saveResultsBtn.addEventListener('click', () => {
        const studentId = sessionStorage.getItem('studentId'); // You would store this after API call
        
        // TODO: Implement save to database
        console.log('Save recommendations for student:', studentId);
        
        // Example API call:
        /*
        fetch(`/api/save-recommendations/${studentId}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ saved: true })
        });
        */
        
        alert('Save functionality ready for backend integration!');
    });

    // ============================================
    // READY FOR DATABASE INTEGRATION
    // ============================================
    console.log('✅ AI Academic Advisor ready for backend/API integration');
});