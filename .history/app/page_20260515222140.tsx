"use client";

import { useState } from "react";

export default function Home() {
  const [lap, setLap] = useState("");
  const [lapsRemaining, setLapsRemaining] = useState("");
  const [tire, setTire] = useState("");
  const [wear, setWear] = useState("");
  const [weather, setWeather] = useState("");
  const [safetyCar, setSafetyCar] = useState("");
  const [temperature, setTemperature] = useState("");

  const [strategy, setStrategy] = useState("");
  const [loading, setLoading] = useState(false);

  async function generateStrategy() {
    setLoading(true);
    setStrategy("");

    const response = await fetch("/api/strategy", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        lap,
        lapsRemaining,
        tire,
        wear,
        weather,
        safetyCar,
        temperature,
      }),
    });

    const data = await response.json();
    setStrategy(data.result);
    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-black text-white p-10">
      <h1 className="text-5xl font-bold mb-8 text-red-500">
        PitWall AI
      </h1>

      <div className="grid gap-4 max-w-xl">
        <input
          className="p-3 rounded bg-gray-900 border border-gray-700"
          placeholder="Current Lap"
          value={lap}
          onChange={(e) => setLap(e.target.value)}
        />

        <input
          className="p-3 rounded bg-gray-900 border border-gray-700"
          placeholder="Laps Remaining"
          value={lapsRemaining}
          onChange={(e) => setLapsRemaining(e.target.value)}
        />

        <input
          className="p-3 rounded bg-gray-900 border border-gray-700"
          placeholder="Tire Compound"
          value={tire}
          onChange={(e) => setTire(e.target.value)}
        />

        <input
          className="p-3 rounded bg-gray-900 border border-gray-700"
          placeholder="Tire Wear %"
          value={wear}
          onChange={(e) => setWear(e.target.value)}
        />

        <input
          className="p-3 rounded bg-gray-900 border border-gray-700"
          placeholder="Weather Conditions"
          value={weather}
          onChange={(e) => setWeather(e.target.value)}
        />

        <input
          className="p-3 rounded bg-gray-900 border border-gray-700"
          placeholder="Safety Car Active?"
          value={safetyCar}
          onChange={(e) => setSafetyCar(e.target.value)}
        />

        <input
          className="p-3 rounded bg-gray-900 border border-gray-700"
          placeholder="Track Temperature"
          value={temperature}
          onChange={(e) => setTemperature(e.target.value)}
        />

        <button
          onClick={generateStrategy}
          className="bg-red-600 hover:bg-red-700 p-3 rounded font-bold"
        >
          Generate Strategy
        </button>
      </div>

      {loading && (
        <p className="mt-8 text-yellow-400">Analyzing race strategy...</p>
      )}

      {strategy && (
        <div className="mt-10 bg-gray-900 p-6 rounded border border-gray-700 max-w-3xl whitespace-pre-wrap">
          {strategy}
        </div>
      )}
    </main>
  );
}