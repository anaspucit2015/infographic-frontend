
import { fontToCSS } from "@/utils/infographicStyles";
import { GraphicContent } from "@/types/graphic";
import { Rocket } from "lucide-react";

// "Stepwise Banner Showcase" template — colored banner top, vertical step banners
export default function InfographicTemplate10({ content }: { content: GraphicContent }) {
  const banner = content.accentColor || "#1B264F";
  const bg = content.backgroundColor || "#D4F1F4";
  const stepColors = ["#D4F1F4", "#75E6DA", "#189AB4"];
  const fontHeading = content.fonts?.heading ? fontToCSS(content.fonts.heading) : "Montserrat";
  const fontBody = content.fonts?.body ? fontToCSS(content.fonts.body) : "Open Sans";
  // Parse: steps = lines of bodyText
  const steps = (content.bodyText || "").split("\n").map(l => l.trim()).filter(Boolean);

  return (
    <div className="w-full h-full flex flex-col" style={{ background: bg, borderRadius: 32 }}>
      {/* Banner Header */}
      <div className="w-full flex items-center px-10 py-7" style={{ background: banner, borderTopLeftRadius: 32, borderTopRightRadius: 32 }}>
        <Rocket size={34} color="#FFD166" className="mr-3" />
        <h1 className="text-3xl font-bold text-white" style={{ fontFamily: fontHeading }}>{content.title}</h1>
      </div>
      {/* Steps */}
      <div className="flex flex-col gap-5 flex-1 p-12">
        {steps.map((step, i) => (
          <div key={i}
               className="flex flex-col w-full rounded-xl shadow-md px-7 py-6"
               style={{
                 background: stepColors[i % stepColors.length],
                 fontFamily: fontBody,
                 minHeight: 70,
               }}>
            <div className="flex items-center gap-4">
              <span className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-xl font-bold shadow"
                    style={{ color: "#1B264F", fontFamily: fontHeading }}
              >{i + 1}</span>
              <span className="font-bold text-lg" style={{ color: "#1B264F" }}>{step.split(":")[0]}</span>
            </div>
            <div className="mt-1 ml-14 text-gray-800 font-semibold">
              {step.split(":").slice(1).join(":")}
            </div>
          </div>
        ))}
      </div>
      {/* Footer CTA */}
      <div className="w-full flex justify-end px-12 pb-8">
        <div className="rounded-xl px-9 py-4 font-bold text-[#1B264F] bg-[#FFD166] shadow-lg">
          {content.subtitle || "Get started now →"}
        </div>
      </div>
    </div>
  );
}
