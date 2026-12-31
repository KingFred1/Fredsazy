import { ImageResponse } from "next/og";

export const runtime = "edge";

const supportedIcons = {
  "icon-192.png": 192,
  "icon-512.png": 512,
  "icon-maskable-512.png": 512,
} as const;

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ icon: string }> },
) {
  const { icon } = await params;
  const size = supportedIcons[icon as keyof typeof supportedIcons];

  if (!size) return new Response("Not found", { status: 404 });

  const isMaskable = icon === "icon-maskable-512.png";
  const inset = isMaskable ? Math.round(size * 0.1) : 0;
  const radius = isMaskable ? Math.round(size * 0.15) : Math.round(size * 0.22);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0f172a",
          borderRadius: radius,
          color: "white",
          fontFamily: "Arial, sans-serif",
          fontSize: Math.round(size * 0.66),
          fontWeight: 800,
          paddingBottom: Math.round(size * 0.04),
          paddingRight: inset,
        }}
      >
        F
      </div>
    ),
    {
      width: size,
      height: size,
      headers: { "Cache-Control": "public, max-age=31536000, immutable" },
    },
  );
}
