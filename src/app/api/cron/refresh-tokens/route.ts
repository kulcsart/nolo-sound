import { NextResponse } from "next/server";
import { artists } from "@/lib/content";
import { getValidToken } from "@/lib/social";
import { platforms } from "@/lib/social/types";

/** Daily Vercel Cron: keeps every artist's tokens alive even without page visits */
export async function GET(request: Request) {
  if (request.headers.get("authorization") !== `Bearer ${process.env.CRON_SECRET}`) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const results: Record<string, string> = {};
  for (const artist of artists) {
    for (const platform of platforms) {
      const key = `${artist.slug}/${platform}`;
      try {
        const token = await getValidToken(artist.slug, platform);
        results[key] = token
          ? `ok, expires ${new Date(token.expiresAt).toISOString()}`
          : "not connected";
      } catch (error) {
        console.error(`[cron] ${key}:`, error);
        results[key] = `error: ${error instanceof Error ? error.message : error}`;
      }
    }
  }

  return NextResponse.json(results);
}
