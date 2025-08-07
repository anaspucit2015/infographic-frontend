import { fontToCSS } from "@/utils/infographicStyles";
import { GraphicContent } from "@/types/graphic";

// A grid-like, clean time management prompt visual (reference: "20 ChatGPT Prompts" and "Master LinkedIn" images)
export default function InfographicTemplate1({ content }: { content: GraphicContent }) {
  const accent = content.accentColor || "#7DDEFE";
  const bg = content.backgroundColor || "#FAFBFD";
  const fontHeading = content.fonts?.heading
    ? fontToCSS(content.fonts.heading)
    : "Montserrat";
  const fontBody = content.fonts?.body
    ? fontToCSS(content.fonts.body)
    : "Open Sans";
  // Divide into multiple boxes based on numbered bullets
  const items =
    content.bodyText
      .split(/\n/)
      .map((s) => s.trim())
      .filter(Boolean)
      .map((txt, i) => ({
        txt,
        idx: i + 1,
      }));

  return (
    <div
      className="w-full h-full rounded-[24px] px-10 py-8 flex flex-col shadow-[0_0_0_4px] animate-fade-in"
      style={{
        background: bg,
        boxShadow: `0 0 0 5px ${accent}22, 0 4px 18px #0002`, // subtle accent border shadow
      }}
    >
      <div className="flex flex-col items-center mb-8">
        <h1
          className="text-4xl font-extrabold text-center"
          style={{ fontFamily: fontHeading }}
        >
          {content.title}
        </h1>
        {content.subtitle && (
          <div
            className="text-lg font-semibold mt-2 mb-1 text-blue-700 text-center"
            style={{ fontFamily: fontBody }}
          >
            {content.subtitle}
          </div>
        )}
      </div>
      {/* Grid of prompt bubbles */}
      <div className="grow grid grid-cols-1 md:grid-cols-2 gap-6">
        {items.map((item, idx) => (
          <div
            key={item.idx}
            className="rounded-xl p-4 bg-white shadow border-l-8 flex gap-3"
            style={{
              borderLeftColor: accent,
              fontFamily: fontBody,
              boxShadow: `0 1px 12px ${accent}22`,
            }}
          >
            <span
              className="font-bold text-2xl w-8 h-8 flex items-center justify-center rounded-full mr-2"
              style={{
                background: accent,
                color: "#fff",
                fontFamily: fontHeading,
              }}
            >
              {item.idx}
            </span>
            <span className="flex-1 text-base">{item.txt}</span>
          </div>
        ))}
      </div>
      {/* Footer for handle */}
      <div className="text-[15px] mt-6 text-right text-neutral-400 font-semibold">
        {content?.template && "@yourhandle"}
      </div>
    </div>
  );
}
