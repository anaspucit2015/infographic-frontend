import { TrialInfoCard } from "./TrialInfoCard";
import { TemplateCard } from "./TemplateCard";
import { ContentCard } from "./ContentCard";
import { DesignCard } from "./DesignCard";
import { FontCard } from "./FontCard";
import { NavBar } from "@/components/NavBar";
import { UpgradeBanner } from "@/components/UpgradeBanner";
import { ExportOptions } from "@/components/graphics/ExportOptions";
import { GraphicsCanvas } from "@/components/graphics/GraphicsCanvas";
import { InfographicPreview } from "@/components/graphics/InfographicPreview";
import React from "react";

interface EditorLayoutProps {
  type: "infographic" | "carousel" | "simple-graphic";
  currentGraphic: any;
  updateGraphic: (u: Partial<any>) => void;
  freeTrialCount: number;
  subscribed: boolean;
  handleExport: () => boolean;
  FREE_TRIAL_LIMIT: number;
}

export const TEMPLATE_MAP: Record<string, string[]> = {
  infographic: [
    "infographic-template-1",
    "infographic-template-2",
    "infographic-template-3",
    "infographic-template-4",
    "infographic-template-5",
    "infographic-template-6",
    "infographic-template-7",
    "infographic-template-8",
    "infographic-template-9",
    "infographic-template-10",
  ],
  carousel: ["carousel"],
  "simple-graphic": ["post"],
};

export function EditorLayout({
  type,
  currentGraphic,
  updateGraphic,
  freeTrialCount,
  subscribed,
  handleExport,
  FREE_TRIAL_LIMIT,
}: EditorLayoutProps) {
  const allowedTemplates = React.useMemo(() => TEMPLATE_MAP[type] || [], [type]);
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f5f8fa] to-[#ebeff3] overflow-x-hidden flex flex-col relative">
      <NavBar />
      <UpgradeBanner />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Montserrat:wght@400;700&family=Lexend:wght@400;700&family=Inter:wght@400;700&family=Roboto:wght@400;700&family=Open+Sans:wght@400;700&family=Ubuntu:wght@400;700&family=Quicksand:wght@400;700&family=Lato:wght@400;700&family=Bebas+Neue:wght@400;700&family=IBM+Plex+Sans:wght@400;700&family=Poppins:wght@400;700&family=Oswald:wght@400;700&family=Lora:wght@400;700&family=Abril+Fatface:wght@400;700&family=Josefin+Sans:wght@400;700&family=Raleway:wght@400;700&family=Merriweather:wght@400;700&family=Nunito:wght@400;700&family=Barlow:wght@400;700&family=PT+Sans:wght@400;700&family=Hind:wght@400;700&family=Rubik:wght@400;700&family=Fira+Sans:wght@400;700&family=Work+Sans:wght@400;700&family=Roboto+Slab:wght@400;700&family=Muli:wght@400;700&family=Cabin:wght@400;700&display=swap"
      />
      <div className="container mx-auto px-1 md:px-6 py-6 md:py-10">
        <div className="mb-6 text-center">
          <h1
            className="text-4xl sm:text-5xl font-bold mb-2 text-foreground"
            style={{
              fontFamily:
                currentGraphic.fonts?.heading ??
                "Montserrat, Arial, Helvetica, sans-serif",
            }}
          >
            {type === "infographic"
              ? "Infographic Creator"
              : type === "carousel"
              ? "Carousel Creator"
              : "Simple Graphic Creator"}
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground leading-7">
            Create stunning, professional graphics for your LinkedIn content
          </p>
        </div>
        {/* Main layout: Preview left, Controls right on desktop */}
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Preview on left */}
          <main className="flex-1 min-w-0 order-1 lg:order-none">
            {/* Desktop: Show preview always visible, fully in view, never cut off or overlapping */}
            <InfographicPreview currentGraphic={currentGraphic} />
            {/* Mobile: Preview above, controls below */}
            <div className="flex lg:hidden justify-center items-center w-full mt-8">
              <div
                className="w-full max-w-md rounded-xl border border-slate-200 shadow bg-white"
                style={{
                  overflow: "hidden",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxSizing: "border-box",
                }}
              >
                <GraphicsCanvas content={currentGraphic} />
              </div>
            </div>
          </main>
          {/* Controls Sidebar on right desktop */}
          <aside
            className="lg:w-1/3 w-full max-w-full order-2 lg:order-none"
            style={{
              // On desktop, make sidebar take full available height and be scrollable.
              // On mobile (lg:hidden), let it be default (not fixed height).
              height: "auto",
              // Below style only applies on desktop (lg:), but safe to apply inline for effect.
            }}
          >
            <div
              className="space-y-6 sticky top-8 lg:max-h-[calc(100vh-4rem)] lg:overflow-y-auto"
              // ^ ensures right panel/aside scrolls if it overflows viewport on desktop
            >
              <TrialInfoCard
                freeTrialCount={freeTrialCount}
                freeTrialLimit={FREE_TRIAL_LIMIT}
                subscribed={subscribed}
              />
              <TemplateCard
                selectedTemplate={currentGraphic.template}
                onTemplateChange={(template) => {
                  updateGraphic({ template });
                }}
                allowedTemplates={allowedTemplates}
              />
              <ContentCard
                title={currentGraphic.title}
                subtitle={currentGraphic.subtitle}
                bodyText={currentGraphic.bodyText}
                onTitleChange={(t) => updateGraphic({ title: t })}
                onSubtitleChange={(st) => updateGraphic({ subtitle: st })}
                onBodyTextChange={(bt) => updateGraphic({ bodyText: bt })}
              />
              <DesignCard
                backgroundColor={currentGraphic.backgroundColor}
                accentColor={currentGraphic.accentColor}
                onBackgroundColorChange={(c) =>
                  updateGraphic({ backgroundColor: c })
                }
                onAccentColorChange={(c) =>
                  updateGraphic({ accentColor: c })
                }
              />
              <FontCard
                fonts={currentGraphic.fonts || {}}
                updateFonts={(fontsUpdate) =>
                  updateGraphic({ fonts: fontsUpdate })
                }
              />
              <div className="pt-4">
                <ExportOptions
                  graphic={currentGraphic}
                  onExport={handleExport}
                  trialLimit={FREE_TRIAL_LIMIT}
                  usageCount={freeTrialCount}
                  subscribed={subscribed}
                />
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
