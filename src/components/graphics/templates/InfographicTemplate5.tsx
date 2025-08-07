
import { fontToCSS } from "@/utils/infographicStyles";
import { GraphicContent } from "@/types/graphic";
import { TrendingUp } from "lucide-react";

// "Vertical Journey Map" template — timeline with step cards
export default function InfographicTemplate5({ content }: { content: GraphicContent }) {
  const bg = content.backgroundColor || "#F9FAFC";
  const accent = content.accentColor || "#7C3AED";
  const step1 = "#FFE3E3";
  const step2 = "#F5FDEC";
  const fontHeading = content.fonts?.heading
    ? fontToCSS(content.fonts.heading)
    : "Montserrat";
  const fontBody = content.fonts?.body
    ? fontToCSS(content.fonts.body)
    : "Open Sans";
  const steps = (content.bodyText || "").split("\n").map(l => l.trim()).filter(Boolean);

  return (
    <div className="w-full h-full flex flex-col px-12 py-12" style={{ background: bg, borderRadius: 32 }}>
      <div className="flex items-center mb-9">
        <TrendingUp size={36} color={accent} className="mr-3" />
        <h1 className="text-4xl font-extrabold" style={{ fontFamily: fontHeading, color: "#211545" }}>{content.title}</h1>
      </div>
      <div className="flex flex-col gap-3 relative ml-7">
        <div className="absolute left-4 top-0 bottom-0 w-2 rounded-full" style={{ background: accent, opacity: 0.18 }}></div>
        {steps.map((s, i) => (
          <div
            key={i}
            className="flex flex-row items-center relative z-10"
          >
            <span
              className="w-12 h-12 rounded-full flex items-center justify-center font-extrabold text-xl shadow border-4 mr-4"
              style={{
                background: i % 2 === 0 ? step1 : step2,
                borderColor: accent,
                color: accent,
                fontFamily: fontHeading,
              }}
            >
              {i + 1}
            </span>
            <div className="flex-1 bg-white rounded-xl shadow border left-0 px-7 py-5" style={{
              borderColor: i % 2 === 0 ? step1 : step2,
              fontFamily: fontBody,
              minHeight: 70
            }}>
              <span className="font-bold text-lg" style={{ color: "#211545" }}>{s.split(":")[0]}</span>
              <span className="block mt-1 text-gray-500 font-medium">{s.split(":").slice(1).join(":")}</span>
            </div>
          </div>
        ))}
      </div>
      {/* Footer */}
      <div className="flex mt-10 items-center justify-end">
        <div className="bg-[#FBBF24] rounded-xl px-8 py-3 font-bold text-gray-900 shadow-sm text-base">
          {content.subtitle || "Ready to start your journey?"}
        </div>
      </div>
      <div className="absolute bottom-8 left-12 text-gray-400 font-semibold">@yourhandle</div>
    </div>
  );
}
