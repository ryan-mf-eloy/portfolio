import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

export const alt = `${profile.name}, ${profile.role.toLowerCase()} in ${profile.city}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const SPINE = 78;
const INK = "#161616";
const PAPER = "#f2f2f0";

const read = (path: string) => readFile(join(process.cwd(), path));

function Spine({ name, color, ink, open }: { name: string; color: string; ink: string; open: boolean }) {
  return (
    <div style={{ width: SPINE, height: "100%", display: "flex", position: "relative", background: color, color: ink }}>
      <div
        style={{
          position: "absolute",
          left: SPINE,
          top: size.height - 28 - SPINE,
          width: 500,
          height: SPINE,
          display: "flex",
          alignItems: "center",
          fontSize: 46,
          fontFamily: open ? "Expanded" : "Condensed",
          letterSpacing: "-0.03em",
          transformOrigin: "left bottom",
          transform: "rotate(-90deg)",
        }}
      >
        {name}
      </div>
    </div>
  );
}

/** The home page with the first door open, for link previews. */
export default async function OpenGraphImage() {
  const [first, ...rest] = projects;
  const [expanded, condensed, text, art] = await Promise.all([
    read("src/assets/mona-sans-expanded-800.ttf"),
    read("src/assets/mona-sans-condensed-700.ttf"),
    read("src/assets/mona-sans-600.ttf"),
    read(`public${first.image.src}`),
  ]);

  const artType = first.image.src.endsWith(".png") ? "image/png" : "image/jpeg";

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: PAPER, color: INK, fontFamily: "Text" }}>
        <div style={{ width: 440, display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "0 0 36px 40px" }}>
          <div style={{ display: "flex", flexDirection: "column", fontFamily: "Expanded", fontSize: 122, lineHeight: 0.98, letterSpacing: "-0.05em" }}>
            {profile.name.split(" ").map((word) => (
              <span key={word}>{word}</span>
            ))}
          </div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 30, fontSize: 27, lineHeight: 1.3 }}>
            <span>{profile.role}</span>
            <span>{profile.city}</span>
          </div>
        </div>
        <Spine name={first.name} color={first.color} ink={INK} open />
        <div style={{ flex: 1, display: "flex", overflow: "hidden", position: "relative" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt=""
            src={`data:${artType};base64,${art.toString("base64")}`}
            width={1120}
            height={630}
            style={{ position: "absolute", left: -380, top: 0 }}
          />
        </div>
        {rest.map((project) => (
          <Spine key={project.id} name={project.name} color={project.color} ink={INK} open={false} />
        ))}
        <Spine name="More" color={INK} ink={PAPER} open={false} />
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Expanded", data: expanded, weight: 800 },
        { name: "Condensed", data: condensed, weight: 700 },
        { name: "Text", data: text, weight: 600 },
      ],
    },
  );
}
