<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>PathFinder - Your Results</title>
    <style>
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: Arial, sans-serif; background: #f0f4f8; min-height: 100vh; display: flex; align-items: center; justify-content: center; }
        .container { background: white; padding: 40px; border-radius: 12px; width: 100%; max-width: 680px; box-shadow: 0 4px 20px rgba(0,0,0,0.1); }
        h1 { color: #2c3e50; margin-bottom: 10px; }
        p.subtitle { color: #666; margin-bottom: 25px; font-size: 14px; }
        .result-box { background: #f4f6f7; padding: 25px; border-left: 5px solid #2c3e50; border-radius: 6px; line-height: 1.9; white-space: pre-wrap; font-size: 15px; }
        a { display: inline-block; margin-top: 25px; color: #2c3e50; text-decoration: none; font-weight: bold; font-size: 14px; }
        a:hover { text-decoration: underline; }
    </style>
</head>
<body>
    <div class="container">
        <h1>🎓 Results for {{ $name }}</h1>
        <p class="subtitle">Based on your academic profile and interests, here are your personalized recommendations:</p>

        <div class="result-box">{{ $recommendation }}</div>

        <a href="/student-form">← Go Back & Try Again</a>
    </div>
</body>
</html>