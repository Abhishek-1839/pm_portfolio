import { ImageResponse } from "next/og";
import { profile } from "@/lib/content";

export const dynamic = "force-static";

/** Social sharing card, generated once at build time. */
export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#f7f9fc",
          color: "#111827",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, color: "#1d4ed8" }}>{profile.eyebrow.replace("→", "to")}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 80 }}>{profile.name}</div>
          <div style={{ display: "flex", fontSize: 44, marginTop: 16, color: "#1d4ed8" }}>{profile.title}</div>
        </div>
        <div style={{ display: "flex", fontSize: 30, maxWidth: 940, color: "#475569" }}>{profile.statement}</div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
