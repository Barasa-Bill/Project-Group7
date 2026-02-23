USE career_guidance_system;

CREATE TABLE students (
    student_id INT PRIMARY KEY AUTO_INCREMENT,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE subjects (
    subject_id INT PRIMARY KEY AUTO_INCREMENT,
    subject_name VARCHAR(50) UNIQUE NOT NULL,
    category VARCHAR(50) -- Science, Arts, Commerce, etc.
);

CREATE TABLE student_grades (
    grade_id INT PRIMARY KEY AUTO_INCREMENT,
    student_id INT,
    subject_id INT,
    grade VARCHAR(2), -- A, B, C, etc.
    FOREIGN KEY (student_id) REFERENCES students(student_id) ON DELETE CASCADE,
    FOREIGN KEY (subject_id) REFERENCES subjects(subject_id) ON DELETE CASCADE
);

CREATE TABLE student_interests (
    interest_id INT PRIMARY KEY AUTO_INCREMENT,
    student_id INT,
    interest_area VARCHAR(100),
    FOREIGN KEY (student_id) REFERENCES students(student_id) ON DELETE CASCADE
);

CREATE TABLE courses (
    course_id INT PRIMARY KEY AUTO_INCREMENT,
    course_name VARCHAR(200) NOT NULL,
    university VARCHAR(200),
    duration_years INT,
    min_grade_requirement VARCHAR(10),
    subject_requirements TEXT,
    career_paths TEXT
);

CREATE TABLE careers (
    career_id INT PRIMARY KEY AUTO_INCREMENT,
    career_title VARCHAR(200) NOT NULL,
    description TEXT,
    avg_salary VARCHAR(50),
    required_skills TEXT,
    growth_outlook VARCHAR(100)
);

CREATE TABLE course_career_mapping (
    mapping_id INT PRIMARY KEY AUTO_INCREMENT,
    course_id INT,
    career_id INT,
    relevance_score INT, -- 1-10
    FOREIGN KEY (course_id) REFERENCES courses(course_id),
    FOREIGN KEY (career_id) REFERENCES careers(career_id)
);

CREATE TABLE resources (
    resource_id INT PRIMARY KEY AUTO_INCREMENT,
    resource_type VARCHAR(50), -- book, video, website, course
    title VARCHAR(200),
    description TEXT,
    url VARCHAR(500),
    career_id INT,
    course_id INT,
    FOREIGN KEY (career_id) REFERENCES careers(career_id),
    FOREIGN KEY (course_id) REFERENCES courses(course_id)
);

CREATE TABLE recommendations (
    recommendation_id INT PRIMARY KEY AUTO_INCREMENT,
    student_id INT,
    generated_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    recommended_courses TEXT,
    recommended_careers TEXT,
    recommended_resources TEXT,
    FOREIGN KEY (student_id) REFERENCES students(student_id) ON DELETE CASCADE
);