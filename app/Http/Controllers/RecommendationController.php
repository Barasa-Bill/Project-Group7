<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class RecommendationController extends Controller
{
    public function showForm()
    {
        return view('student-form');
    }

    public function recommend(Request $request)
    {
        $name = $request->name;
        $interests = $request->interests;
        $biology = $request->biology;
        $chemistry = $request->chemistry;
        $mathematics = $request->mathematics;
        $english = $request->english;
        $history = $request->history;

        $prompt = "You are a career guidance counselor in Kenya.
A student named $name has the following KCSE results:
- Biology: $biology
- Chemistry: $chemistry
- Mathematics: $mathematics
- English: $english
- History/Geography: $history
- Personal interests: $interests

Based on this profile provide:
1. Three recommended university courses in Kenya with reasons.
2. Three matching career paths with brief descriptions.
3. One motivational message.";

        $response = Http::timeout(60)->withHeaders([
            'Authorization' => 'Bearer ' . env('GROQ_API_KEY'),
            'Content-Type' => 'application/json',
        ])->post('https://openrouter.ai/api/v1/chat/completions', [
            'model' => 'arcee-ai/trinity-large-preview:free',
            'messages' => [
                ['role' => 'user', 'content' => $prompt]
            ]
        ]);

        $responseData = $response->json();

        if (isset($responseData['choices'][0]['message']['content'])) {
            $recommendation = $responseData['choices'][0]['message']['content'];
        } else {
            $recommendation = 'Sorry, we could not generate recommendations at this time. Please try again.';
        }

        return view('results', compact('recommendation', 'name'));
    }
}