// Reference: "6-section Grid with headline and color blocks" (think Master LinkedIn/Finding Content/Green/Orange template)
import { fontToCSS } from "@/utils/infographicStyles";
import { GraphicContent } from "@/types/graphic";

export default function InfographicTemplate2({ content }: { content: GraphicContent }) {
  const bg = content.backgroundColor || "#FDF8F3";
  const accent = content.accentColor || "#7BD59D";
  const fontHeading = content.fonts?.heading
    ? fontToCSS(content.fonts.heading)
    : "Montserrat";
  const fontBody = content.fonts?.body
    ? fontToCSS(content.fonts.body)
    : "Open Sans";

  // Split up to 6 main sections (could be tips or headings in bodyText)
  const lines = content.bodyText
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .slice(0, 6);

  return (
    <div
      className="w-full h-full rounded-[24px] px-12 py-7 flex flex-col"
      style={{ background: bg }}
    >
      <div className="mb-8 text-center">
        <h1
          className="text-4xl font-extrabold"
          style={{
            fontFamily: fontHeading,
            color: accent,
            lineHeight: "1.12",
          }}
        >
          {content.title}
        </h1>
        {content.subtitle && (
          <div className="text-lg font-medium text-neutral-600 mt-2" style={{ fontFamily: fontBody }}>
            {content.subtitle}
          </div>
        )}
      </div>
      <div className="grow grid grid-cols-2 md:grid-cols-3 gap-6">
        {lines.map((text, i) => (
          <div
            key={i}
            className="flex flex-col justify-between rounded-xl shadow-md px-4 py-5 bg-white border-2"
            style={{
              borderColor: accent,
              fontFamily: fontBody,
              minHeight: 120,
            }}
          >
            <div className="flex items-center gap-2 mb-2">
              <span
                className="w-7 h-7 text-lg font-bold rounded-lg flex items-center justify-center"
                style={{
                  background: accent,
                  color: "#fff",
                  fontFamily: fontHeading,
                }}
              >
                {i + 1}
              </span>
              <span className="font-semibold">{text}</span>
            </div>
            <div className="mt-2 text-neutral-500 font-medium text-sm">{/* short description goes here if structured */}</div>
          </div>
        ))}
      </div>
      {/* Footer */}
      <div className="text-[15px] mt-6 text-center text-neutral-400 font-semibold">@yourhandle</div>
    </div>
  );
}
