import type { Metadata } from "next";
import { artists } from "@/lib/content";
import { kvConfigured } from "@/lib/kv";
import { getStoredToken } from "@/lib/social";
import { isAdminKey } from "@/lib/social/oauth";
import { platforms } from "@/lib/social/types";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Bekötés — Nolo Sound", robots: { index: false } };

const labels = { instagram: "Instagram", tiktok: "TikTok" } as const;

/** Hidden page: /connect?key=<CONNECT_SECRET>. Artists connect their accounts here once. */
export default async function ConnectPage({
  searchParams,
}: {
  searchParams: Promise<{ key?: string }>;
}) {
  const { key } = await searchParams;
  if (!isAdminKey(key)) {
    return <p className="p-10 text-ivory">Nincs hozzáférés.</p>;
  }

  const rows = await Promise.all(
    artists.map(async (artist) => ({
      artist,
      tokens: await Promise.all(
        platforms.map(async (platform) => ({
          platform,
          token: await getStoredToken(artist.slug, platform).catch(() => null),
        })),
      ),
    })),
  );

  return (
    <main className="min-h-screen bg-nearblack px-6 py-16 font-[family-name:var(--font-body)] text-cream">
      <div className="mx-auto flex max-w-[720px] flex-col gap-10">
        <header className="flex flex-col gap-3">
          <h1 className="font-[family-name:var(--font-heading)] text-[36px] text-ivory">
            Közösségi fiókok bekötése
          </h1>
          <p className="text-sand">
            Előadónként egyszer kell bejelentkezni. Utána a bejegyzések automatikusan
            megjelennek, a hozzáférést a rendszer magától megújítja.
          </p>
          {!kvConfigured && (
            <p className="text-rosegold">⚠ A tárhely (Upstash Redis) még nincs beállítva.</p>
          )}
        </header>

        {rows.map(({ artist, tokens }) => (
          <section key={artist.slug} className="flex flex-col gap-4 rounded bg-[#231812] p-6">
            <h2 className="font-[family-name:var(--font-heading)] text-[24px] text-[#f5deb3]">
              {artist.name}
            </h2>
            {tokens.map(({ platform, token }) => (
              <div
                key={platform}
                className="flex flex-wrap items-center justify-between gap-4 border-t border-muddywaters-15 pt-4"
              >
                <div className="flex flex-col">
                  <span className="text-ivory">{labels[platform]}</span>
                  <span className="text-[13px] text-warmtan">
                    {token
                      ? `Bekötve${token.accountName ? `: ${token.accountName}` : ""} · érvényes: ${new Date(
                          token.refreshExpiresAt ?? token.expiresAt,
                        ).toLocaleDateString("hu-HU")}`
                      : "Nincs bekötve"}
                  </span>
                </div>
                <a
                  href={`/api/connect/${platform}?artist=${artist.slug}&key=${encodeURIComponent(key!)}`}
                  className="btn-gold-glow rounded-sm bg-gold px-5 py-2 text-[13px] font-semibold text-nearblack hover:bg-goldshimmer"
                >
                  {token ? "Újrakötés" : "Bekötés"}
                </a>
              </div>
            ))}
          </section>
        ))}
      </div>
    </main>
  );
}
