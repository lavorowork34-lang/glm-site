import { NextRequest, NextResponse } from "next/server"

// Cache the signed URL for 30 minutes
let cachedUrl: string | null = null
let cachedAt = 0
const CACHE_TTL = 30 * 60 * 1000

async function getVideoUrl(): Promise<string | null> {
  const now = Date.now()
  if (cachedUrl && now - cachedAt < CACHE_TTL) return cachedUrl

  const res = await fetch("https://api.streamable.com/videos/y47x3z")
  if (!res.ok) return null

  const data = await res.json()
  let mp4Url = data?.files?.mp4?.url || data?.files?.["mp4-mobile"]?.url
  if (!mp4Url) return null
  if (mp4Url.startsWith("//")) mp4Url = "https:" + mp4Url

  cachedUrl = mp4Url
  cachedAt = now
  return mp4Url
}

export async function GET(request: NextRequest) {
  const url = await getVideoUrl()
  if (!url) {
    return NextResponse.json({ error: "Video not found" }, { status: 404 })
  }

  // Forward range headers for seeking support
  const rangeHeader = request.headers.get("range")
  const headers: Record<string, string> = {}
  if (rangeHeader) {
    headers["Range"] = rangeHeader
  }

  const videoRes = await fetch(url, { headers })

  const responseHeaders = new Headers()
  responseHeaders.set("Content-Type", videoRes.headers.get("Content-Type") || "video/mp4")
  responseHeaders.set("Accept-Ranges", "bytes")
  responseHeaders.set("Cache-Control", "public, max-age=3600")

  const contentLength = videoRes.headers.get("Content-Length")
  if (contentLength) responseHeaders.set("Content-Length", contentLength)

  const contentRange = videoRes.headers.get("Content-Range")
  if (contentRange) responseHeaders.set("Content-Range", contentRange)

  return new NextResponse(videoRes.body, {
    status: videoRes.status,
    headers: responseHeaders,
  })
}
