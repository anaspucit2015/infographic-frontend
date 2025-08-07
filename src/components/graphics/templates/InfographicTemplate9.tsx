
import { fontToCSS } from "@/utils/infographicStyles";
import { GraphicContent } from "@/types/graphic";
import { MapPin } from "lucide-react";

// "Highlight Timeline" template — vertical milestones, alternating sides/cards
export default function InfographicTemplate9({ content }: { content: GraphicContent }) {
  const bg = content.backgroundColor || "#FFFFFF";
  const accent = content.accentColor || "#3799F9";
  const fontHeading = content.fonts?.heading ? fontToCSS(content.fonts.heading) : "Montserrat";
  const fontBody = content.fonts?.body ? fontToCSS(content.fonts.body) : "Open Sans";
  // Steps: each line: label | date | description
  const milestones = (content.bodyText || "").split("\n").map(l => l.split("|")).filter(a => a.length >= 3);

  const highlightColors = ["#FFF4D6", "#CFE5F2", "#FBD3E6", "#D3F9D7"];

  return (
    <div className="w-full h-full flex flex-col px-14 py-10" style={{ background: bg, borderRadius: 32 }}>
      <div className="flex items-center gap-2 mb-6">
        <MapPin size={27} color={accent} />
        <h1 className="text-3xl font-bold" style={{ fontFamily: fontHeading, color: accent }}>{content.title}</h1>
      </div>
      <div className="relative flex-1 flex flex-col gap-10 justify-center">
        <div className="absolute left-1/2 top-6 bottom-8 w-2 rounded-full bg-[#3799F9] opacity-30 z-0" style={{ transform: "translateX(-50%)" }} />
        {milestones.map(([label, date, desc], i) => (
          <div key={i} className="flex w-full items-center z-10 relative">
            <div className={`w-1/2 pr-5 ${i % 2 == 0 ? "justify-end flex" : "invisible"}`}>
              <div className="rounded-2xl shadow-lg p-6 min-w-[230px]" style={{
                background: highlightColors[i % highlightColors.length],
                fontFamily: fontBody,
                borderLeft: `5px solid ${accent}`,
              }}>
                <div className="font-bold text-lg text-[#273945]">{label.trim()}</div>
                <div className="text-xs font-medium text-gray-500 mb-1">{date.trim()}</div>
                <div className="text-gray-700 font-medium">{desc.trim()}</div>
              </div>
            </div>
            {/* Milestone pin/connector */}
            <div className="flex flex-col items-center justify-center min-w-[50px] z-10">
              <span className="w-11 h-11 rounded-full flex items-center justify-center font-extrabold text-xl shadow border-4 border-white bg-[#3799F9]"
                style={{ color: "#fff", fontFamily: fontHeading }}>{i + 1}</span>
            </div>
            <div className={`w-1/2 pl-5 ${i % 2 !== 0 ? "justify-start flex" : "invisible"}`}>
              <div className="rounded-2xl shadow-lg p-6 min-w-[230px]" style={{
                background: highlightColors[i % highlightColors.length],
                fontFamily: fontBody,
                borderRight: `5px solid ${accent}`,
              }}>
                <div className="font-bold text-lg text-[#273945]">{label.trim()}</div>
                <div className="text-xs font-medium text-gray-500 mb-1">{date.trim()}</div>
                <div className="text-gray-700 font-medium">{desc.trim()}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-between mt-8">
        <div className="text-gray-400 font-semibold">@yourhandle</div>
        <div className="rounded-xl px-8 py-3 font-bold text-white bg-[#34C759] shadow-sm">
          {content.subtitle || "DM for results"}
        </div>
      </div>
    </div>
  );
}
