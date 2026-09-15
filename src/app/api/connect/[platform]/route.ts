import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { artists } from "@/lib/content";
import { kvConfigured, kvSet } from "@/lib/kv";
import { authorizeUrl, isAdminKey, redirectUri } from "@/lib/social/oauth";
import { isPlatform } from "@/lib/social/types";

/** Starts the OAuth flow: /api/connect/instagram?artist=<slug>&key=<CONNECT_SECRET> */
export async function GET(
  request: Request,
  { params }: { params: Promise<{ platform: string }> },
) {
  const { platform } = await params;
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("artist");

  if (!isPlatform(platform)) return new NextResponse("Unknown platform", { status: 404 });
  if (!isAdminKey(searchParams.get("key"))) return new NextResponse("Forbidden", { status: 403 });
  if (!artists.some((artist) => artist.slug === slug)) {
    return new NextResponse("Unknown artist", { status: 404 });
  }
  if (!kvConfigured) return new NextResponse("Storage is not configured", { status: 500 });

  const state = randomUUID();
  await kvSet(`oauth-state:${state}`, { slug, platform }, 600);

  return NextResponse.redirect(
    authorizeUrl(platform, redirectUri(platform, request.url), state),
  );
}
