
import { fontToCSS } from "@/utils/infographicStyles";
import { GraphicContent } from "@/types/graphic";
import { Ruler } from "lucide-react";

// "Blueprint Playbook" template — grid BG, steps in outlined boxes, accent vertical bar
export default function InfographicTemplate7({ content }: { content: GraphicContent }) {
  const bg = content.backgroundColor || "#F8FAFF";
  const accent = content.accentColor || "#2457C5";
  const gridLine = "#E5EDFB";
  const fontHeading = content.fonts?.heading ? fontToCSS(content.fonts.heading) : "Montserrat";
  const fontBody = content.fonts?.body ? fontToCSS(content.fonts.body) : "Open Sans";
  const steps = (content.bodyText || "").split("\n").map(l => l.trim()).filter(Boolean);

  return (
    <div
      className="w-full h-full flex flex-col px-10 py-8 relative overflow-hidden"
      style={{
        background: bg,
        borderRadius: 32,
      }}
    >
      <div className="absolute inset-0 z-0 pointer-events-none"
           style={{
             backgroundImage: `linear-gradient(0deg, transparent 24%, ${gridLine} 25%, transparent 26%, transparent 74%, ${gridLine} 75%, transparent 76%), linear-gradient(90deg, transparent 24%, ${gridLine} 25%, transparent 26%, transparent 74%, ${gridLine} 75%, transparent 76%)`,
             backgroundSize: "60px 60px",
           }} />
      {/* Blueprint Title */}
      <div className="flex items-center mb-6 z-10">
        <Ruler size={34} color={accent} className="mr-2" />
        <h1 className="text-3xl font-extrabold" style={{ fontFamily: fontHeading, color: accent }}>{content.title}</h1>
      </div>
      {/* Accent vertical bar */}
      <div className="absolute right-0 top-8 bottom-8 w-6 z-0 rounded-l-full shadow-xl" style={{ background: "#FDBA21", opacity: 0.65 }} />
      <div className="grid grid-cols-2 gap-6 z-10">
        {steps.map((step, idx) => (
          <div key={idx} className="flex flex-row p-6 bg-white rounded-xl border-2 shadow-md items-center"
               style={{
                 borderColor: "#87A9D9",
                 fontFamily: fontBody,
               }}>
            <span className="w-9 h-9 rounded-full flex items-center justify-center text-xl font-bold mr-4"
                  style={{ background: accent, color: "#fff", fontFamily: fontHeading }}>
              {idx + 1}
            </span>
            <div>
              <div className="font-semibold text-lg" style={{ color: accent }}>{step.split(":")[0]}</div>
              <div className="text-gray-700 mt-1">{step.split(":").slice(1).join(":")}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="flex mt-8 justify-end z-10">
        <div className="bg-[#FDBA21] rounded-xl px-8 py-3 font-bold text-gray-900 shadow-sm">
          {content.subtitle || "Playbook ready for action!"}
        </div>
      </div>
      <div className="absolute bottom-7 left-10 text-gray-400 font-semibold">@yourhandle</div>
    </div>
  );
}
