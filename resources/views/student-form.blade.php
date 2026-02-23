<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>PathFinder - Student Form</title>
    <style>
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: Arial, sans-serif; background: #f0f4f8; min-height: 100vh; display: flex; align-items: center; justify-content: center; }
        .container { background: white; padding: 40px; border-radius: 12px; width: 100%; max-width: 580px; box-shadow: 0 4px 20px rgba(0,0,0,0.1); }
        h1 { color: #2c3e50; margin-bottom: 5px; }
        p { color: #666; margin-bottom: 25px; font-size: 14px; }
        label { display: block; margin-top: 15px; font-weight: bold; color: #2c3e50; font-size: 14px; }
        input, select, textarea { width: 100%; padding: 10px; margin-top: 5px; border: 1px solid #ddd; border-radius: 6px; font-size: 14px; }
        textarea { resize: vertical; }
        button { margin-top: 25px; width: 100%; background: #2c3e50; color: white; padding: 14px; border: none; border-radius: 6px; cursor: pointer; font-size: 16px; font-weight: bold; }
        button:hover { background: #34495e; }
    </style>
</head>
<body>
    <div class="container">
        <h1>🎓 PathFinder</h1>
        <p>Enter your academic profile and we'll recommend the best courses and careers for you.</p>

        <form action="/recommend" method="POST">
            @csrf

            <label>Your Name</label>
            <input type="text" name="name" placeholder="e.g. Jane Wanjiku" required>

            <label>Biology Grade</label>
            <select name="biology">
                <option>A</option><option>A-</option><option>B+</option>
                <option>B</option><option>B-</option><option>C+</option>
                <option>C</option><option>C-</option><option>D+</option>
                <option>D</option><option>E</option>
            </select>

            <label>Chemistry Grade</label>
            <select name="chemistry">
                <option>A</option><option>A-</option><option>B+</option>
                <option>B</option><option>B-</option><option>C+</option>
                <option>C</option><option>C-</option><option>D+</option>
                <option>D</option><option>E</option>
            </select>

            <label>Mathematics Grade</label>
            <select name="mathematics">
                <option>A</option><option>A-</option><option>B+</option>
                <option>B</option><option>B-</option><option>C+</option>
                <option>C</option><option>C-</option><option>D+</option>
                <option>D</option><option>E</option>
            </select>

            <label>English Grade</label>
            <select name="english">
                <option>A</option><option>A-</option><option>B+</option>
                <option>B</option><option>B-</option><option>C+</option>
                <option>C</option><option>C-</option><option>D+</option>
                <option>D</option><option>E</option>
            </select>

            <label>History / Geography Grade</label>
            <select name="history">
                <option>A</option><option>A-</option><option>B+</option>
                <option>B</option><option>B-</option><option>C+</option>
                <option>C</option><option>C-</option><option>D+</option>
                <option>D</option><option>E</option>
            </select>

            <label>Your Interests & Hobbies</label>
            <textarea name="interests" rows="3" placeholder="e.g. I enjoy helping people, I like computers, I love art and design..." required></textarea>

            <button type="submit">🔍 Get My Recommendations</button>
        </form>
    </div>
</body>
</html>


