
import { fontToCSS } from "@/utils/infographicStyles";

interface InfographicProcessProps {
  title: string;
  subtitle?: string;
  steps: { heading: string; content: string[] }[];
  palette: string[];
  fontSettings: {
    heading: string;
    subtitle: string;
    section: string;
    body: string;
  };
  backgroundColor?: string;
}

export const InfographicProcess = ({
  title,
  subtitle,
  steps,
  palette,
  fontSettings,
  backgroundColor,
}: InfographicProcessProps) => {
  return (
    <div
      className="w-full h-full flex flex-col p-6"
      style={{ background: backgroundColor || "#fff", minHeight: "100%" }}
    >
      <div className="mx-auto text-center mb-8">
        <h1
          className="text-4xl font-bold"
          style={{ fontFamily: fontToCSS(fontSettings.heading) }}
        >
          {title}
        </h1>
        {subtitle && (
          <h2
            className="text-xl font-semibold mt-1"
            style={{ fontFamily: fontToCSS(fontSettings.subtitle), color: palette[1] }}
          >
            {subtitle}
          </h2>
        )}
      </div>
      <div className="flex-1 flex flex-col gap-0 justify-center relative">
        {steps.map((step, i) => (
          <div key={i} className="relative flex items-center z-10 mb-4 group">
            {i > 0 && (
              <div className="absolute -top-6 left-8 flex flex-col items-center">
                <svg width={28} height={30} viewBox="0 0 28 30">
                  <path d="M14 0 v24" stroke={palette[i - 1]} strokeWidth={3} />
                  <polygon points="14,28 18,22 10,22" fill={palette[i]} />
                </svg>
              </div>
            )}
            <div
              className="rounded-xl shadow-lg p-6 flex-1 bg-white group-hover:scale-105 transition-transform border-l-8"
              style={{
                borderColor: palette[i % palette.length],
                fontFamily: fontToCSS(fontSettings.section),
                background: "#fff"
              }}
            >
              <div className="flex items-center gap-3 mb-1">
                <span
                  className="w-8 h-8 rounded-full flex items-center justify-center text-xl font-bold shadow"
                  style={{
                    background: palette[i % palette.length],
                    color: "#fff",
                    fontFamily: fontToCSS(fontSettings.section),
                  }}
                >
                  {i + 1}
                </span>
                <span className="font-semibold text-lg" style={{ color: palette[i % palette.length] }}>
                  {step.heading}
                </span>
              </div>
              <ul className="ml-11 list-disc text-gray-700 text-md" style={{ fontFamily: fontToCSS(fontSettings.body) }}>
                {step.content.map((line, idx) => (
                  <li key={idx}>{line}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
