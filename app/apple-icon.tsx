import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #0f172a 0%, #0a0f1c 100%)",
          borderRadius: 40,
          border: "6px solid #3b82f6",
          color: "#f8fafc",
          fontSize: 82,
          fontWeight: 800,
          letterSpacing: -3,
        }}
      >
        HG
      </div>
    ),
    { ...size }
  );
}
