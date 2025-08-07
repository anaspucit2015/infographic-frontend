
import { fontToCSS } from "@/utils/infographicStyles";
import { GraphicContent } from "@/types/graphic";
import { AlertTriangle, CheckCircle2 } from "lucide-react";

// "Split Myths & Facts" template — columns with pairs and arrows
export default function InfographicTemplate6({ content }: { content: GraphicContent }) {
  const bg = content.backgroundColor || "linear-gradient(90deg,#FFF7F4 0%,#EDF7FA 100%)";
  const mythColor = "#E73E37";
  const factColor = "#30C56C";
  const accent = content.accentColor || "#FFD86A";
  const fontHeading = content.fonts?.heading ? fontToCSS(content.fonts.heading) : "Montserrat";
  const fontBody = content.fonts?.body ? fontToCSS(content.fonts.body) : "Open Sans";

  // Split body into rows of Myths||Facts
  const rows = (content.bodyText || "").split("\n").map(l => l.split("||")).filter(p => p.length === 2);

  return (
    <div className="w-full h-full flex flex-col px-12 py-10" style={{ background: bg, borderRadius: 32 }}>
      <div className="flex items-center mb-7">
        <AlertTriangle size={32} color={mythColor} className="mr-2" />
        <h1 className="text-3xl font-bold" style={{ fontFamily: fontHeading }}>{content.title}</h1>
      </div>
      <div className="grid grid-cols-2 gap-7">
        <div>
          <div className="font-bold mb-2 text-lg" style={{ color: mythColor, fontFamily: fontHeading }}>Myths</div>
          {rows.map(([myth], i) => (
            <div key={i} className="bg-white p-5 rounded-xl flex items-center mb-3 shadow border-l-8"
              style={{ borderColor: mythColor, fontFamily: fontBody }}>
              <AlertTriangle size={22} color={mythColor} className="mr-2" />
              <span className="font-semibold">{myth.trim()}</span>
            </div>
          ))}
        </div>
        <div>
          <div className="font-bold mb-2 text-lg" style={{ color: factColor, fontFamily: fontHeading }}>Facts</div>
          {rows.map(([, fact], i) => (
            <div key={i} className="bg-white p-5 rounded-xl flex items-center mb-3 shadow border-l-8"
              style={{ borderColor: factColor, fontFamily: fontBody }}>
              <CheckCircle2 size={22} color={factColor} className="mr-2" />
              <span className="font-semibold">{fact.trim()}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-8 flex justify-between items-center">
        <span className="text-sm text-gray-400 font-semibold">@yourhandle</span>
        <div className="flex items-center bg-[#FFCC44] rounded-xl px-6 py-2 font-bold text-gray-800 shadow-sm">
          <CheckCircle2 size={22} className="mr-2" color={factColor} />
          {content.subtitle || "Save for later or share if helpful!"}
        </div>
      </div>
    </div>
  );
}
