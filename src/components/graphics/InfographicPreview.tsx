
import React from "react";
import { InfographicPreviewContainer } from "./InfographicPreviewContainer";
import { InfographicCanvasWrapper } from "./InfographicCanvasWrapper";
import type { GraphicContent } from "@/types/graphic";

interface InfographicPreviewProps {
  currentGraphic: GraphicContent;
}

/**
 * Main preview component for desktop: composes container (scaling, centering) and canvas (dimensions).
 */
export const InfographicPreview: React.FC<InfographicPreviewProps> = ({ currentGraphic }) => {
  return (
    <InfographicPreviewContainer>
      <InfographicCanvasWrapper currentGraphic={currentGraphic} />
    </InfographicPreviewContainer>
  );
};
