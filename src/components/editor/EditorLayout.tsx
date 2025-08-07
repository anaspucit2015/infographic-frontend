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
import React, { useState } from "react";
import { Wrench, X } from "lucide-react";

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
  const [isSidebarOpen, setSidebarOpen] = React.useState(false);
  const [sidebarVisible, setSidebarVisible] = useState(false);
  const allowedTemplates = React.useMemo(
    () => TEMPLATE_MAP[type] || [],
    [type]
  );
  return (
    <div className="bg-gradient-to-br from-[#f5f8fa] to-[#ebeff3] overflow-x-hidden flex flex-col relative">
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
          {/* Toggle Button */}
          {/* Sidebar Toggle Button */}
          {!sidebarVisible && (
            <button
              onClick={() => setSidebarVisible(true)}
              className="fixed top-1/2 right-2 outline outline-blue-500 transform -translate-y-1/2 z-[60] p-2 bg-white border shadow-md rounded-full hover:bg-slate-100 transition"
            >
              <Wrench size={24} />
            </button>
          )}

          {/* Slide-In Sidebar */}
          <aside
            className={`fixed top-0 right-0 z-[50] h-full w-full max-w-sm bg-white border-l shadow-xl transform transition-transform duration-300 ${
              sidebarVisible ? "translate-x-0" : "translate-x-full"
            }`}
          >
            {/* Close Button */}
            <div className="flex justify-between items-center p-4 border-b">
              <h2 className="text-lg font-semibold">Editor Tools</h2>
              <button
                onClick={() => setSidebarVisible(false)}
                className="p-1 rounded hover:bg-slate-100"
              >
                <X color="red" size={24} />
              </button>
            </div>

            <div className="p-2 space-y-2 overflow-y-auto h-[calc(100vh-4rem)]">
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
                onAccentColorChange={(c) => updateGraphic({ accentColor: c })}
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
