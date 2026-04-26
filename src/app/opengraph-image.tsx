import { ImageResponse } from "next/og";

export const alt =
  "Adam Styer — AI operating systems for small business operators.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#f7f5f0",
          color: "#1c1c1c",
          padding: "80px",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 22,
            color: "#b35a2b",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            marginBottom: 56,
            display: "flex",
          }}
        >
          Operator · Builder · Broker
        </div>

        <div
          style={{
            fontSize: 80,
            fontWeight: 600,
            lineHeight: 1.04,
            letterSpacing: "-0.02em",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div>AI operating systems</div>
          <div style={{ color: "#5a5a5a" }}>
            for small business operators.
          </div>
        </div>

        <div
          style={{
            marginTop: "auto",
            fontSize: 22,
            color: "#5a5a5a",
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <span>Adam Styer</span>
          <span>astyer-site.vercel.app</span>
        </div>
      </div>
    ),
    size,
  );
}
