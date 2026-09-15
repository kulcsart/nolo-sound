import { kvTake } from "@/lib/kv";
import { saveToken } from "@/lib/social";
import { exchangeCode, redirectUri } from "@/lib/social/oauth";
import { isPlatform, type Platform } from "@/lib/social/types";

function page(title: string, message: string, status = 200) {
  return new Response(
    `<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex">
<body style="font-family:system-ui;background:#130f0c;color:#ede3d5;display:grid;place-items:center;min-height:100vh;margin:0;padding:24px">
<div style="max-width:480px;text-align:center"><h1 style="color:#b8935a">${title}</h1><p>${message}</p></div></body>`,
    { status, headers: { "Content-Type": "text/html; charset=utf-8" } },
  );
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ platform: string }> },
) {
  const { platform } = await params;
  const { searchParams } = new URL(request.url);
  const code = searchParams.get("code");
  const state = searchParams.get("state");

  if (!isPlatform(platform)) return page("Hiba", "Ismeretlen platform.", 404);
  if (!code || !state) {
    return page("Megszakítva", "A bekötés nem fejeződött be. Próbáld újra.", 400);
  }

  const pending = await kvTake<{ slug: string; platform: Platform }>(`oauth-state:${state}`);
  if (!pending || pending.platform !== platform) {
    return page("Lejárt link", "A bekötési link lejárt. Indítsd újra a bekötő oldalról.", 400);
  }

  try {
    const token = await exchangeCode(platform, code, redirectUri(platform, request.url));
    await saveToken(pending.slug, platform, token);
    return page(
      "Sikeres bekötés ✓",
      `${token.accountName ? `@${token.accountName} ` : ""}bekötve. Az új bejegyzések egy órán belül megjelennek az oldalon. Ezt az ablakot bezárhatod.`,
    );
  } catch (error) {
    console.error(`[connect] ${pending.slug}/${platform}:`, error);
    return page("Hiba", "Nem sikerült a bekötés. Kérlek, szólj a fejlesztőnek.", 500);
  }
}
