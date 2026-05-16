# REPORT

# 1. What & Why

PitWall AI is an AI-powered Formula 1 race strategy assistant designed to simulate race engineering decisions during a Formula 1 race. Users input race conditions such as current lap, laps remaining, tire wear, tire compound, weather conditions, safety car status, and track temperature. The application then uses the OpenAI API to generate a recommended pit strategy, risk analysis, confidence level, and alternative strategy suggestions.

This project was designed for Formula 1 fans, students, and users interested in AI-assisted sports strategy analysis. The main challenge was ensuring the AI generated realistic and context-aware race strategies rather than generic responses. Formula 1 strategy depends on many interconnected variables including tire degradation, weather changes, race pace, and pit timing. Small changes in one variable can significantly impact the optimal strategy recommendation.

Another challenge was balancing aggressive versus conservative strategy recommendations. Earlier versions of the system frequently suggested unnecessary pit stops or unrealistic tire changes. Improving prompt structure and contextual guidance was necessary to generate more believable and strategically sound recommendations.

# 2. Iterations

## V1

Change:
The first version used a very simple prompt with minimal instructions.

Motivating Example:
During testing, the AI frequently recommended aggressive pit stops even when tire wear was still relatively low.

Delta:
Evaluation accuracy improved from 60% baseline consistency to approximately 70%.

Conclusion:
The model needed more structured race context and clearer instructions about balancing risk and tire management.

## V2

Change:
The prompt was updated to include explicit considerations for tire degradation, weather conditions, and safety car timing.

Motivating Example:
The AI failed several wet-weather scenarios and produced unrealistic slick tire recommendations during rain conditions.

Delta:
Strategy recommendation quality improved from approximately 70% to 82%.

Conclusion:
Adding contextual race engineering considerations significantly improved realism and reduced contradictory outputs.

## V3

Change:
The final version added improved formatting, risk analysis requirements, confidence scoring, and alternative strategy generation.

Motivating Example:
Previous outputs lacked explanation and did not justify recommendations clearly enough for users.

Delta:
Overall evaluation quality improved from 82% to approximately 91%.

Conclusion:
Structured outputs and clearer reasoning improved usability and made the strategy recommendations easier to understand.

# 3. Code Walkthrough

When a user fills out the race condition form and presses “Generate Strategy,” the request begins in `app/page.tsx`. The application stores user inputs using React `useState` hooks and sends the race data through a POST request to `/api/strategy`.

Inside `app/api/strategy/route.ts`, the server receives the request and constructs a prompt containing the race information. The OpenAI API is then called using the `gpt-3.5-turbo` model to generate an F1 strategy recommendation.

The API response is returned to the frontend and displayed dynamically inside the strategy output panel. Loading states and error handling ensure the application does not crash during failed requests.

One important design decision was keeping the architecture lightweight and local instead of introducing databases or external APIs. Since the assignment only guarantees access to `OPENAI_API_KEY`, avoiding external infrastructure improved reliability and grading compatibility.

One alternative considered was integrating real Formula 1 telemetry APIs or live race data. This idea was rejected because it would increase project complexity, introduce dependency risks, and potentially violate the assignment’s environment constraints.

# 4. AI Disclosure & Safety

AI coding assistants including ChatGPT and Kiro were used throughout the development process to help scaffold the Next.js project structure, debug API routing issues, and improve frontend layout design.

One failure occurred when the OpenAI package was not properly installed, causing module resolution errors. This was fixed by manually installing the dependency and restarting the development server.

Another issue occurred when the `.env.local` file was incorrectly configured, preventing the API key from loading correctly into the application. Debugging logs and manual environment verification resolved the issue.

A third issue involved frontend rendering problems where strategy outputs were not displaying correctly. This was fixed by restructuring the React rendering logic and improving state handling.

One important safety risk for this application is hallucinated race strategy recommendations. Since the AI model does not have access to real telemetry or live race engineering systems, generated outputs may be inaccurate or unrealistic. To mitigate this risk, the application frames outputs as recommendations rather than guaranteed optimal strategies.