import React, { useRef, useEffect, useState } from "react";
import { GraphicsCanvas } from "./GraphicsCanvas";
import type { GraphicContent } from "@/types/graphic";

// Canvas export size constants
const INFO_WIDTH = 1200;
const INFO_HEIGHT = 1500;

interface InfographicCanvasWrapperProps {
  currentGraphic: GraphicContent;
}

/**
 * Responsive, centered infographic preview.
 * - Never overlaps sidebar
 * - Padding for breathing room
 * - 1:1 preview (no zoom up), always fits within the allowed preview column
 * - Scales down when screen is too small, always fully visible
 */
export const InfographicCanvasWrapper: React.FC<InfographicCanvasWrapperProps> = ({
  currentGraphic,
}) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    function handleResize() {
      if (!wrapperRef.current) return;
      const availableWidth = wrapperRef.current.offsetWidth;
      const scalingFactor = Math.min(availableWidth / INFO_WIDTH, 1);
      setScale(scalingFactor);
    }
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Use ResizeObserver for better responsiveness
  useEffect(() => {
    if (!wrapperRef.current) return;
    const node = wrapperRef.current;
    const handleObserver = () => {
      const availableWidth = node.offsetWidth;
      const scalingFactor = Math.min(availableWidth / INFO_WIDTH, 1);
      setScale(scalingFactor);
    };
    handleObserver();
    let observer: ResizeObserver | null = null;
    if (typeof window !== "undefined" && "ResizeObserver" in window) {
      observer = new ResizeObserver(handleObserver);
      observer.observe(node);
    }
    return () => {
      if (observer) observer.disconnect();
    };
  }, []);

  return (
    <>
      <style>{`
        /* Responsive preview wrapper */
        .infographic-preview-root {
          width: 100vw;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-start;
          margin-top: 2rem; /* Space below page title/subtitle for mobile/tablet */
        }
        @media (min-width: 992px) {
          .infographic-preview-root {
            margin-top: 5.5rem; /* Much larger space for desktop, prevents overlap with subtitle */
          }
        }
        .infographic-preview-main {
          display: flex;
          justify-content: center;
          align-items: flex-start;
          width: 100%;
          padding: 32px 0;
        }
        .infographic-preview-canvasbox {
          background: white;
          border-radius: 18px;
          box-shadow: 0 2px 16px 0 rgba(30,36,46,0.06);
          border: 1px solid #e5e8ef;
          overflow: visible;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        @media (min-width: 992px) {
          .infographic-preview-main {
            max-width: 900px;
            padding-left: 32px;
            padding-right: 32px;
            margin-left: auto;
            margin-right: auto;
          }
        }

        @media (max-width: 991px) {
          .infographic-preview-main {
            max-width: 95vw;
            padding-left: 24px;
            padding-right: 24px;
          }
        }

        @media (max-width: 575px) {
          .infographic-preview-root {
            margin-top: 1rem;
          }
          .infographic-preview-main {
            max-width: 100vw;
            padding-left: 8px;
            padding-right: 8px;
            padding-top: 16px;
            padding-bottom: 16px;
          }
        }
      `}</style>
      <div className="infographic-preview-root" ref={wrapperRef}>
        <div className="infographic-preview-main">
          <div
            className="infographic-preview-canvasbox"
            style={{
              width: INFO_WIDTH * scale,
              height: INFO_HEIGHT * scale,
              minWidth: 0,
              minHeight: 0,
              maxWidth: "100vw",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto",
              background: "#fff",
              transform: `scale(${scale})`,
              transformOrigin: "top center",
              transition: "transform 0.2s cubic-bezier(.4,0,.2,1)",
              boxSizing: "content-box",
              boxShadow: "0 2px 16px 0 rgba(30,36,46,0.06)",
              borderRadius: "18px",
              border: "1px solid #e5e8ef"
            }}
          >
            <GraphicsCanvas content={currentGraphic} />
          </div>
        </div>
      </div>
    </>
  );
};
