import { ImageResponse } from "next/og";

export const alt = "Adam Styer — I replaced my admin team with AI.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const geistMonoRes = await fetch(
    "https://github.com/vercel/geist-font/raw/main/packages/next/dist/fonts/geist-mono/GeistMono-Bold.ttf",
  );
  const geistMono = geistMonoRes.ok ? await geistMonoRes.arrayBuffer() : null;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#0a0a0a",
          color: "#fafafa",
          padding: "80px",
          fontFamily: "GeistMono, ui-monospace, monospace",
        }}
      >
        <div
          style={{
            fontSize: 22,
            color: "#a1a1aa",
            marginBottom: 48,
            display: "flex",
          }}
        >
          ~/adam-styer $ whoami
        </div>

        <div
          style={{
            fontSize: 76,
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div>I replaced my</div>
          <div>admin team with AI.</div>
          <div style={{ color: "#a1a1aa", marginTop: 8 }}>
            Now I help other operators
          </div>
          <div style={{ color: "#a1a1aa" }}>do the same.</div>
        </div>

        <div
          style={{
            marginTop: "auto",
            fontSize: 22,
            color: "#a1a1aa",
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <span>astyer-site.vercel.app</span>
          <span>// systems builder by obsession</span>
        </div>
      </div>
    ),
    {
      ...size,
      ...(geistMono
        ? {
            fonts: [
              {
                name: "GeistMono",
                data: geistMono,
                style: "normal",
                weight: 700,
              },
            ],
          }
        : {}),
    },
  );
}
