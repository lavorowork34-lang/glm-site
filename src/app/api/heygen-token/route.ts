import { NextResponse } from "next/server";

export async function POST() {
  try {
    const API_KEY = process.env.HEYGEN_API_KEY;

    if (!API_KEY) {
      // For development/demo purposes if key is missing
      // In production, this should return a real token from HeyGen API
      return NextResponse.json({ 
        token: "", 
        error: "HEYGEN_API_KEY not configured" 
      }, { status: 400 });
    }

    const response = await fetch("https://api.heygen.com/v1/streaming.create_token", {
      method: "POST",
      headers: {
        "x-api-key": API_KEY,
      },
    });

    const data = await response.json();

    return NextResponse.json({ token: data.data.token });
  } catch (error) {
    console.error("HeyGen token error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
