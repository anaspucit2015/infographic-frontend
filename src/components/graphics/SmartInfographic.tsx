import { GraphicContent } from "@/types/graphic";
import { parseUserContent } from "@/utils/contentParser";
import { getDefaultPalette, DEFAULT_FONTS } from "@/utils/infographicStyles";
import { InfographicProcess } from "./InfographicProcess";
import { InfographicTips } from "./InfographicTips";
import { InfographicComparison } from "./InfographicComparison";

interface SmartInfographicProps {
  content: GraphicContent;
  fonts?: {
    heading?: string;
    subtitle?: string;
    section?: string;
    body?: string;
  },
  backgroundColor?: string;
}

export const SmartInfographic = ({ content, fonts, backgroundColor }: SmartInfographicProps) => {
  const parsed = parseUserContent(content.title, content.subtitle, content.bodyText);
  const palette = getDefaultPalette(parsed.contentType);

  const fontSettings = {
    heading: fonts?.heading || DEFAULT_FONTS.heading,
    subtitle: fonts?.subtitle || DEFAULT_FONTS.subtitle,
    section: fonts?.section || DEFAULT_FONTS.section,
    body: fonts?.body || DEFAULT_FONTS.body,
  };

  // COUNT SECTIONS to see if it's visually empty
  let notEnoughSections = false;
  let minSections = 4;
  if (parsed.contentType === 'tips' || parsed.contentType === 'steps') {
    notEnoughSections = (parsed.sections?.length ?? parsed.keyPoints?.length ?? 0) < minSections;
  } else if (parsed.contentType === "comparison") {
    notEnoughSections = (parsed.sections?.length ?? 0) < 2;
  }

  if (parsed.contentType === "steps") {
    return (
      <InfographicProcess
        title={parsed.mainTitle}
        subtitle={parsed.subtitle}
        steps={parsed.sections}
        palette={palette}
        fontSettings={fontSettings}
        backgroundColor={backgroundColor}
      />
    );
  }

  if (parsed.contentType === "tips") {
    return (
      <InfographicTips
        title={parsed.mainTitle}
        subtitle={parsed.subtitle}
        tips={parsed.keyPoints}
        palette={palette}
        fontSettings={fontSettings}
        backgroundColor={backgroundColor}
      />
    );
  }

  if (parsed.contentType === "comparison") {
    return (
      <InfographicComparison
        title={parsed.mainTitle}
        subtitle={parsed.subtitle}
        sections={parsed.sections}
        palette={palette}
        fontSettings={fontSettings}
        backgroundColor={backgroundColor}
      />
    );
  }

  // Fallback to process if unknown
  return (
    <InfographicProcess
      title={parsed.mainTitle}
      subtitle={parsed.subtitle}
      steps={parsed.sections}
      palette={palette}
      fontSettings={fontSettings}
      backgroundColor={backgroundColor}
    />
  );
};
