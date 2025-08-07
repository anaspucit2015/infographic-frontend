
import { fontToCSS } from "@/utils/infographicStyles";
import { GraphicContent } from "@/types/graphic";
import { BarChart3 } from "lucide-react";

// "Hero Data Insight" template: Big stat, three subpoints, animated icon
export default function InfographicTemplate4({ content }: { content: GraphicContent }) {
  const bg = content.backgroundColor || "#FFFFFF";
  const accent = content.accentColor || "#3477FF";
  const fontHeading = content.fonts?.heading
    ? fontToCSS(content.fonts.heading)
    : "Montserrat";
  const fontBody = content.fonts?.body
    ? fontToCSS(content.fonts.body)
    : "Open Sans";

  // Extract: If first line in body is "84%: ..." treat as stat
  const lines = (content.bodyText || "").split("\n").map(l => l.trim()).filter(Boolean);
  let stat = "";
  let statLabel = "";
  let insights: string[] = [];
  if (lines[0] && lines[0].match(/^-?\d+%/)) {
    const parts = lines[0].split(":");
    stat = parts[0] || "";
    statLabel = parts.slice(1).join(":") || "";
    insights = lines.slice(1, 4);
  } else {
    stat = "84%";
    statLabel = "of LinkedIn users want actionable content";
    insights = lines.slice(0, 3);
  }

  return (
    <div className="w-full h-full flex flex-col px-12 py-10" style={{ background: bg, borderRadius: 32 }}>
      <div className="flex justify-center items-center mb-2">
        {/* Animated data icon */}
        <BarChart3 size={37} color={accent} className="mr-2 animate-pulse" />
        <h1
          className="text-3xl font-extrabold"
          style={{ fontFamily: fontHeading, color: accent }}
        >{content.title}</h1>
      </div>
      <div className="flex flex-col items-center justify-center my-4">
        <span className="font-extrabold text-[90px] tracking-tight" style={{ color: accent, fontFamily: fontHeading, lineHeight: 1 }}>
          {stat}
        </span>
        <span className="mt-1 text-xl font-medium text-gray-500" style={{ fontFamily: fontBody }}>
          {statLabel}
        </span>
      </div>
      <div className="flex-1 flex flex-row gap-7 mt-7 items-start justify-center">
        {insights.map((text, i) => (
          <div
            key={i}
            className="flex-1 flex flex-col items-center bg-[#F3F7FA] rounded-2xl shadow px-5 py-7 min-w-[220px] max-w-[260px] border border-[#C2D2E8]"
            style={{ minHeight: 130 }}
          >
            <span
              className="mb-1 text-3xl font-extrabold"
              style={{
                color: accent,
                fontFamily: fontHeading,
              }}
            >{String.fromCharCode(65 + i)}</span>
            <div className="text-center font-semibold text-base" style={{ fontFamily: fontBody }}>{text}</div>
          </div>
        ))}
      </div>
      {/* Footer */}
      <div className="flex justify-between mt-8 items-center w-full">
        <div className="text-sm text-gray-400 font-semibold">@yourhandle</div>
        <div className="rounded-xl px-7 py-3 font-bold text-white" style={{ background: "#1FC76A" }}>
          Want more insights?
        </div>
      </div>
    </div>
  );
}
