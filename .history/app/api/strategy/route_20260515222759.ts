import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const prompt = `
You are an expert Formula 1 race strategist.

Analyze the following race conditions and provide:

1. Best pit strategy
2. Recommended tire compound
3. Risk analysis
4. Confidence level
5. Alternative strategy

Race Data:
- Current Lap: ${body.lap}
- Laps Remaining: ${body.lapsRemaining}
- Tire Compound: ${body.tire}
- Tire Wear: ${body.wear}%
- Weather: ${body.weather}
- Safety Car: ${body.safetyCar}
- Track Temperature: ${body.temperature}

Be realistic, strategic, and concise.
`;

    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are a professional Formula 1 strategist.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    return Response.json({
      result: completion.choices[0].message.content,
    });
  } catch (error) {
    console.error(error);

    return Response.json({
      result: "Something went wrong generating the strategy.",
    });
  }
}