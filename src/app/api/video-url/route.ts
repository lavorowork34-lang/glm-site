import { NextResponse } from "next/server"

// Cache the signed URL for 30 minutes
let cachedUrl: string | null = null
let cachedAt = 0
const CACHE_TTL = 30 * 60 * 1000

export async function GET() {
  const now = Date.now()

  if (cachedUrl && now - cachedAt < CACHE_TTL) {
    return NextResponse.json({ url: cachedUrl })
  }

  try {
    const res = await fetch("https://api.streamable.com/videos/y47x3z", {
      next: { revalidate: 1800 },
    })

    if (!res.ok) {
      return NextResponse.json({ error: "Failed to fetch video info" }, { status: 502 })
    }

    const data = await res.json()
    let mp4Url = data?.files?.mp4?.url || data?.files?.["mp4-mobile"]?.url

    if (!mp4Url) {
      return NextResponse.json({ error: "No mp4 URL found" }, { status: 404 })
    }

    if (mp4Url.startsWith("//")) {
      mp4Url = "https:" + mp4Url
    }

    cachedUrl = mp4Url
    cachedAt = now

    return NextResponse.json({ url: mp4Url })
  } catch (e) {
    return NextResponse.json({ error: "Internal error" }, { status: 500 })
  }
}
