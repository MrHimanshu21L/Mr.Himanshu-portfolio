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
          background: "linear-gradient(135deg, #f4f7fb 0%, #e8eff8 100%)",
          borderRadius: 40,
          border: "6px solid #1d4ed8",
          color: "#0f172a",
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
