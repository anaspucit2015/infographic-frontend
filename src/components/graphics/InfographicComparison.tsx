
import { fontToCSS } from "@/utils/infographicStyles";

interface InfographicComparisonProps {
  title: string;
  subtitle?: string;
  sections: { heading: string; content: string[] }[];
  palette: string[];
  fontSettings: {
    heading: string;
    subtitle: string;
    section: string;
    body: string;
  };
  backgroundColor?: string;
}

export const InfographicComparison = ({
  title,
  subtitle,
  sections,
  palette,
  fontSettings,
  backgroundColor,
}: InfographicComparisonProps) => {
  const columns = [sections[0] || { heading: "Option 1", content: [""] }, sections[1] || { heading: "Option 2", content: [""] }];
  return (
    <div
      className="w-full h-full flex flex-col p-6"
      style={{ background: backgroundColor || "#fff", minHeight: "100%" }}
    >
      <div className="mx-auto text-center mb-6">
        <h1
          className="text-3xl font-extrabold"
          style={{ fontFamily: fontToCSS(fontSettings.heading), color: palette[2] }}
        >{title}</h1>
        {subtitle && (
          <h2
            className="text-lg font-semibold"
            style={{
              fontFamily: fontToCSS(fontSettings.subtitle),
              color: palette[0]
            }}
          >{subtitle}</h2>
        )}
      </div>
      <div className="flex-1 grid grid-cols-2 gap-5 items-stretch">
        {columns.map((col, i) => (
          <div
            key={i}
            className="flex flex-col rounded-2xl shadow-xl border-2 p-6"
            style={{ 
              borderColor: palette[i],
              background: "#fff",
              minHeight: "200px"
            }}
          >
            <div className="flex items-center mb-2">
              <span className="w-11 h-11 mr-3 rounded-xl flex items-center justify-center text-2xl font-extrabold"
                    style={{
                      background: palette[i],
                      color: "#fff",
                      fontFamily: fontToCSS(fontSettings.section),
                    }}
              >{String.fromCharCode(65 + i)}</span>
              <span className="text-xl font-bold" style={{
                fontFamily: fontToCSS(fontSettings.section),
                color: palette[i],
              }}>{col.heading}</span>
            </div>
            <ol className="list-decimal text-gray-700 ml-7" style={{ fontFamily: fontToCSS(fontSettings.body) }}>
              {col.content.map((line, idx) =>
                line && (<li key={idx} className="mb-1">{line}</li>)
              )}
            </ol>
          </div>
        ))}
      </div>
    </div>
  );
};
