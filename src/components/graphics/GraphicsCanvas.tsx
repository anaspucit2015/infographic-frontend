import { GraphicContent } from "@/types/graphic";
import { SmartInfographic } from "./SmartInfographic";
import InfographicTemplate1 from "./templates/InfographicTemplate1";
import InfographicTemplate2 from "./templates/InfographicTemplate2";
import InfographicTemplate3 from "./templates/InfographicTemplate3";
import InfographicTemplate4 from "./templates/InfographicTemplate4";
import InfographicTemplate5 from "./templates/InfographicTemplate5";
import InfographicTemplate6 from "./templates/InfographicTemplate6";
import InfographicTemplate7 from "./templates/InfographicTemplate7";
import InfographicTemplate8 from "./templates/InfographicTemplate8";
import InfographicTemplate9 from "./templates/InfographicTemplate9";
import InfographicTemplate10 from "./templates/InfographicTemplate10";
import InfographicFrameworkGrid from "./templates/InfographicFrameworkGrid";

// Export size constants
const INFO_WIDTH = 1200;
const INFO_HEIGHT = 1500;

export function GraphicsCanvas({ content }: { content: GraphicContent }) {
  let CanvasComp = null;
  // Render the appropriate template by string id
  switch (content.template) {
    case "infographic-template-1":
      CanvasComp = <InfographicTemplate1 content={content} />;
      break;
    case "infographic-template-2":
      CanvasComp = <InfographicTemplate2 content={content} />;
      break;
    case "infographic-template-3":
      CanvasComp = <InfographicTemplate3 content={content} />;
      break;
    case "framework-grid":
      CanvasComp = <InfographicFrameworkGrid content={content} />;
      break;
    case "infographic-template-4":
      CanvasComp = <InfographicTemplate4 content={content} />;
      break;
    case "infographic-template-5":
      CanvasComp = <InfographicTemplate5 content={content} />;
      break;
    case "infographic-template-6":
      CanvasComp = <InfographicTemplate6 content={content} />;
      break;
    case "infographic-template-7":
      CanvasComp = <InfographicTemplate7 content={content} />;
      break;
    case "infographic-template-8":
      CanvasComp = <InfographicTemplate8 content={content} />;
      break;
    case "infographic-template-9":
      CanvasComp = <InfographicTemplate9 content={content} />;
      break;
    case "infographic-template-10":
      CanvasComp = <InfographicTemplate10 content={content} />;
      break;
    default:
      CanvasComp = (
        <SmartInfographic
          content={content}
          fonts={content.fonts}
          backgroundColor={content.backgroundColor}
        />
      );
  }

  // Always render canvas at fixed export size with background fill (not transparent)
  return (
    <div
      className="infographic-canvas"
      style={{
        width: `${INFO_WIDTH}px`,
        height: `${INFO_HEIGHT}px`,
        background: content.backgroundColor || "#fff",
        position: "relative",
        display: "block",
        overflow: "visible",
        aspectRatio: `${INFO_WIDTH} / ${INFO_HEIGHT}`,
        boxShadow: "0 2px 16px 0 rgba(30,36,46,0.06)",
        borderRadius: "18px",
        border: "1px solid #e5e8ef",
        // Remove margin so the canvas sits flush in its parent
        margin: 0,
        padding: 0,
      }}
    >
      {CanvasComp}
    </div>
  );
}
