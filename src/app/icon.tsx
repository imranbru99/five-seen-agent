import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 32,
          height: 32,
          background: "#f7fbff",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "6px 5px",
          gap: 2,
        }}
      >
        <div style={{ height: 2, width: "100%", background: "#2f5f93" }} />
        <div style={{ height: 2, width: "100%", background: "#2f5f93" }} />
        <div style={{ height: 2, width: "100%", background: "#2f5f93" }} />
        <div style={{ height: 2, width: "100%", background: "#2f5f93" }} />
        <div style={{ height: 2, width: "100%", background: "#2f5f93" }} />
      </div>
    ),
    size,
  );
}
