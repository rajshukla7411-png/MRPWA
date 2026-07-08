import { GoogleGenAI, Type } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

// Initialize Gemini client on server-side with User-Agent header for telemetry.
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

export async function POST(req: NextRequest) {
  try {
    const { station } = await req.json();
    if (!station || typeof station !== 'string' || !station.trim()) {
      return NextResponse.json({ error: "Railway station name is required." }, { status: 400 });
    }

    const cleanedStation = station.trim();

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `Perform a search for the latest real-time train status, passenger announcements, service updates, delay reports, work schedules, or local news relating to "${cleanedStation}" railway station. 
Focus on very recent reports. 
Provide a list of up to 4 relevant and recent service update items.
For each item, provide:
- title: A short, high-fidelity passenger-facing headline.
- status: A relevant status classification, one of: "Alert", "Delay", "Notice", "Good Service", "Information".
- summary: A clear 1-2 sentence description explaining the news or update.
- date: A string representing when this was published or "Recent".
- source: The news publisher, railway zone, or authority source (e.g. Central Railway, Indian Railways, Local Media, News).
- sourceUrl: A specific URL link for the source if found in your search citations, otherwise an empty string.`,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            station: { type: Type.STRING },
            lastUpdated: { type: Type.STRING, description: "Formatted timestamp of this search" },
            updates: {
              type: Type.ARRAY,
              description: "List of recent service updates or news stories found",
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  status: { type: Type.STRING },
                  summary: { type: Type.STRING },
                  date: { type: Type.STRING },
                  source: { type: Type.STRING },
                  sourceUrl: { type: Type.STRING },
                },
                required: ["title", "status", "summary", "date", "source"],
              },
            },
          },
          required: ["station", "lastUpdated", "updates"],
        },
      },
    });

    const text = response.text;
    if (!text) {
      return NextResponse.json({ error: "Failed to generate service updates text." }, { status: 500 });
    }

    const data = JSON.parse(text);
    
    // Also extract the grounding search citations/URLs to provide verifiable proof
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    const citations = chunks?.map(chunk => ({
      title: chunk.web?.title || "",
      uri: chunk.web?.uri || ""
    })).filter(c => c.uri) || [];

    return NextResponse.json({
      ...data,
      citations
    });
  } catch (err: any) {
    console.error("Error fetching station updates via Google Search Grounding:", err);
    return NextResponse.json({ 
      error: "Could not fetch service updates. Please verify your connection or try again later.",
      details: err.message || ""
    }, { status: 500 });
  }
}
