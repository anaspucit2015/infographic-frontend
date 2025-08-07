
import { fontToCSS } from "@/utils/infographicStyles";

interface InfographicTipsProps {
  title: string;
  subtitle?: string;
  tips: string[];
  palette: string[];
  fontSettings: {
    heading: string;
    subtitle: string;
    section: string;
    body: string;
  };
  backgroundColor?: string;
}
const bubbleSVG = (color: string) => (
  <svg width={28} height={28} viewBox="0 0 28 28">
    <ellipse cx={14} cy={14} rx={12} ry={10} fill={color} fillOpacity={0.16} />
  </svg>
);

export const InfographicTips = ({
  title,
  subtitle,
  tips,
  palette,
  fontSettings,
  backgroundColor,
}: InfographicTipsProps) => {
  return (
    <div
      className="w-full h-full flex flex-col p-6"
      style={{ background: backgroundColor || "#fff", minHeight: "100%" }}
    >
      <div className="mx-auto text-center mb-6">
        <h1
          className="text-3xl font-bold"
          style={{ fontFamily: fontToCSS(fontSettings.heading), color: palette[0] }}
        >{title}</h1>
        {subtitle && (
          <h2
            className="text-lg font-medium"
            style={{
              fontFamily: fontToCSS(fontSettings.subtitle),
              color: "#7D5FFF"
            }}
          >{subtitle}</h2>
        )}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
        {tips.map((tip, i) => (
          <div key={i} className="flex items-start gap-3 rounded-xl border-2 p-5 relative shadow group bg-white"
               style={{
                 borderColor: palette[i % palette.length],
                 background: "#fff",
                 minHeight: "120px"
               }}>
            <span className="absolute -top-4 left-2">{bubbleSVG(palette[i % palette.length])}</span>
            <span className="w-9 h-9 rounded-full flex items-center justify-center font-bold"
                  style={{
                    backgroundColor: palette[i % palette.length], color: "#fff", fontFamily: fontToCSS(fontSettings.section)
                  }}>{i + 1}</span>
            <div>
              <div className="font-semibold text-base mb-1" style={{ fontFamily: fontToCSS(fontSettings.section) }}>
                Tip {i + 1}
              </div>
              <div className="text-gray-700" style={{ fontFamily: fontToCSS(fontSettings.body) }}>
                {tip}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
