import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: "You are an expert Formula 1 strategist.",
        },
        {
          role: "user",
          content: `
Current Lap: ${body.lap}
Laps Remaining: ${body.lapsRemaining}
Tire Compound: ${body.tire}
Tire Wear: ${body.wear}
Weather: ${body.weather}
Safety Car: ${body.safetyCar}
Track Temperature: ${body.temperature}

Give:
1. Best strategy
2. Tire recommendation
3. Risks
4. Confidence
`,
        },
      ],
    });

    return Response.json({
      result: completion.choices[0].message.content,
    });
  } catch (err: any) {
    console.error("ERROR:", err);

    return Response.json({
      result: "API ERROR: " + err.message,
    });
  }
}