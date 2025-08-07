
import { fontToCSS } from "@/utils/infographicStyles";
import { GraphicContent } from "@/types/graphic";
import { Layers } from "lucide-react";

// "Mosaic Insights" template — asymmetric mosaic grid
export default function InfographicTemplate8({ content }: { content: GraphicContent }) {
  const bg = content.backgroundColor || "#FAF7F3";
  const accent = content.accentColor || "#5A4AE3";
  const fontHeading = content.fonts?.heading ? fontToCSS(content.fonts.heading) : "Montserrat";
  const fontBody = content.fonts?.body ? fontToCSS(content.fonts.body) : "Open Sans";
  // Assume 6 lines: 1 large, 2 medium, 3 small
  const insights = (content.bodyText || "").split("\n").map(l => l.trim()).filter(Boolean);

  // Split items for mosaic
  const large = insights[0] || "";
  const medium = insights.slice(1, 3);
  const small = insights.slice(3, 6);

  const colors = [
    "#39B77B", "#F2C94C", "#FF8197", "#A7AFFF", "#FFF7D6", "#E1ECC8"
  ];

  return (
    <div className="w-full h-full flex flex-col p-10" style={{ background: bg, borderRadius: 32 }}>
      <div className="flex items-center gap-2 mb-4">
        <Layers size={28} color={accent} />
        <h1 className="text-3xl font-bold" style={{ fontFamily: fontHeading, color: accent }}>{content.title}</h1>
      </div>
      <div className="mb-4 text-lg text-gray-600" style={{ fontFamily: fontBody }}>
        {content.subtitle}
      </div>
      {/* Mosaic grid */}
      <div className="grid grid-cols-3 gap-5 flex-1">
        {/* Large block */}
        <div className="col-span-2 row-span-2 bg-white rounded-2xl shadow-lg p-7 flex flex-col justify-center" style={{ background: colors[0], fontFamily: fontBody, minHeight: 200 }}>
          <div className="text-base uppercase font-bold mb-1 text-gray-700">Top Insight</div>
          <div className="font-extrabold text-xl text-gray-900">{large}</div>
        </div>
        {/* Medium blocks */}
        <div className="col-span-1 row-span-1 bg-white rounded-xl shadow p-5 flex flex-col items-center justify-center" style={{ background: colors[1], fontFamily: fontBody }}>
          <div className="font-semibold">{medium[0]}</div>
        </div>
        <div className="col-span-1 row-span-1 bg-white rounded-xl shadow p-5 flex flex-col items-center justify-center" style={{ background: colors[2], fontFamily: fontBody }}>
          <div className="font-semibold">{medium[1]}</div>
        </div>
        {/* Small blocks */}
        <div className="col-span-1 row-span-1 bg-white rounded-lg shadow p-3" style={{ background: colors[3], fontFamily: fontBody }}>
          <div className="text-xs font-medium">{small[0]}</div>
        </div>
        <div className="col-span-1 row-span-1 bg-white rounded-lg shadow p-3" style={{ background: colors[4], fontFamily: fontBody }}>
          <div className="text-xs font-medium">{small[1]}</div>
        </div>
        <div className="col-span-1 row-span-1 bg-white rounded-lg shadow p-3" style={{ background: colors[5], fontFamily: fontBody }}>
          <div className="text-xs font-medium">{small[2]}</div>
        </div>
      </div>
      {/* Footer */}
      <div className="flex justify-end mt-4">
        <div className="bg-[#39B77B] rounded-xl px-7 py-3 font-bold text-white">
          {content.subtitle ? "Save for later" : "@yourhandle"}
        </div>
      </div>
    </div>
  );
}
