import { useState, useEffect } from "react";
import { DEFAULT_FONTS } from "@/utils/infographicStyles";
import type { GraphicContent } from "@/types/graphic";

const FREE_TRIAL_LIMIT = 5;

export function useGraphicEditor() {
  const [currentGraphic, setCurrentGraphic] = useState<GraphicContent>({
    title: "10 LinkedIn Growth Tips",
    subtitle: "Boost Your Professional Presence",
    bodyText: `Profile Optimization: Complete your profile with a professional photo and compelling headline.
Content Strategy: Share valuable insights and industry knowledge regularly.
Engagement: Respond to comments and engage with others' posts meaningfully.
Networking: Connect with industry professionals and thought leaders.
Analytics: Track your post performance and adjust your strategy.
Consistency: Post regularly to maintain visibility in your network.`,
    template: "smart-infographic",
    backgroundColor: "#FFFFFF",
    accentColor: "#90EE90",
    fonts: {
      heading: DEFAULT_FONTS.heading,
      subtitle: DEFAULT_FONTS.subtitle,
      section: DEFAULT_FONTS.section,
      body: DEFAULT_FONTS.body,
    },
  });

  const updateGraphic = (updates: Partial<GraphicContent>) => {
    setCurrentGraphic((prev) => ({
      ...prev,
      ...updates,
      fonts: {
        ...prev.fonts,
        ...(updates.fonts || {}),
      },
    }));
  };

  const [freeTrialCount, setFreeTrialCount] = useState<number>(() => {
    const stored = localStorage.getItem("freeTrialCount");
    return stored ? Number(stored) : 0;
  });
  const [subscribed, setSubscribed] = useState<boolean>(() => {
    return !!localStorage.getItem("isSubscribed");
  });

  useEffect(() => {
    localStorage.setItem("freeTrialCount", String(freeTrialCount));
  }, [freeTrialCount]);

  useEffect(() => {
    if (subscribed) localStorage.setItem("isSubscribed", "true");
    else localStorage.removeItem("isSubscribed");
  }, [subscribed]);

  const handleExport = () => {
    if (subscribed) return true;
    if (freeTrialCount < FREE_TRIAL_LIMIT) {
      setFreeTrialCount((count) => count + 1);
      return true;
    }
    return false;
  };

  return {
    currentGraphic,
    updateGraphic,
    freeTrialCount,
    setFreeTrialCount,
    subscribed,
    setSubscribed,
    handleExport,
    FREE_TRIAL_LIMIT,
  };
}
