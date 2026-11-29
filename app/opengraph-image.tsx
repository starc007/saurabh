import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Saurabh Chauhan, Design / Frontend Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

const PRODUCTS = ["Tracwell", "beUI", "beUI Pro", "dotsafe"];

export default async function OGImage() {
  const avatar = await readFile(join(process.cwd(), "public/profile.png"));
  const avatarSrc = `data:image/png;base64,${avatar.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#0f0f0f",
          backgroundImage:
            "radial-gradient(70% 90% at 85% 10%, rgba(255,255,255,0.14), transparent 60%), radial-gradient(50% 60% at 10% 100%, rgba(255,255,255,0.06), transparent 70%)",
          color: "#ededed",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <img src={avatarSrc} width={64} height={64} alt="" style={{ borderRadius: "999px" }} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "26px", fontWeight: 600 }}>Saurabh Chauhan</span>
            <span style={{ fontSize: "20px", color: "#8f8f8f" }}>saura3h.xyz</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <span style={{ fontSize: "76px", fontWeight: 600, letterSpacing: "-0.04em", lineHeight: 1.05 }}>
            I build products
          </span>
          <span style={{ fontSize: "76px", fontWeight: 600, letterSpacing: "-0.04em", lineHeight: 1.05, color: "#8f8f8f" }}>
            people use and pay for.
          </span>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: "24px", color: "#a3a3a3" }}>Design / Frontend Engineer · India</span>
          <div style={{ display: "flex", gap: "10px" }}>
            {PRODUCTS.map((p) => (
              <span
                key={p}
                style={{
                  fontSize: "18px",
                  color: "#d4d4d4",
                  border: "1px solid #2a2a2a",
                  padding: "8px 16px",
                  borderRadius: "999px",
                }}
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
