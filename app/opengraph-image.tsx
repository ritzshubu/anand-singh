import { ImageResponse } from "next/og";
import { site } from "../lib/site";

export const alt = "Anand Speech Therapy Services — home-based in Patna and online";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          backgroundColor: "#e5eee3",
          color: "#20382e",
          padding: "76px",
          border: "26px solid #fbf9f2",
        }}
      >
        <div style={{ fontSize: 24, letterSpacing: 4, color: "#37604d" }}>
          SPEECH &amp; LANGUAGE THERAPY
        </div>
        <div style={{ display: "flex", fontSize: 82, margin: "16px 0" }}>
          {site.practitioner}
        </div>
        <div style={{ fontSize: 34 }}>Home-based in Patna · Online sessions</div>
        <div style={{ fontSize: 24, marginTop: 62, color: "#37604d" }}>{site.name}</div>
      </div>
    ),
    size,
  );
}
