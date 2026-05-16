# PitWall AI

PitWall AI is an AI-powered Formula 1 race strategy assistant built with Next.js and the OpenAI API.

The app analyzes race conditions such as:
- current lap
- tire wear
- weather
- safety car conditions
- track temperature

It then generates an F1 pit strategy recommendation using an LLM.

## Features

- AI-generated pit strategy recommendations
- Dynamic race condition analysis
- Tire recommendation logic
- Risk analysis
- Loading and error handling
- Modern Formula 1 inspired UI

## Tech Stack

- Next.js
- TypeScript
- Tailwind CSS
- OpenAI API

## Setup

Clone the repository:

```bash
git clone YOUR_GITHUB_LINK
```

Install dependencies:

```bash
npm install
```

Create a `.env.local` file:

```env
OPENAI_API_KEY=your_api_key_here
```

Run the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Example Scenario

- Lap: 42
- Tire Wear: 78%
- Weather: Light Rain

The AI may recommend:
- pitting for intermediates
- adjusting pit timing
- risk mitigation strategy

## Evaluation

The `eval/` directory contains sample test cases used to evaluate the AI strategy recommendations.