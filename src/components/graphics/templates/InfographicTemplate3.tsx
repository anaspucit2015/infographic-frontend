
import React from "react";
import type { GraphicContent } from "@/types/graphic";

// Theme constants
const COLORS = {
  primary: "#1C3C5A",      // deep navy
  secondary: "#3AAA35",    // soft green
  accent1: "#F3C13A",      // warm amber
  accent2: "#F7F8F9",      // light grey
};
const BOX_RADIUS = 8;
const BOX_SHADOW = "0 0 6px rgba(0,0,0,0.08)";
const OUTER_PADDING = 48;
const GUTTER = 40;
const CIRCLE_SIZE = 32;

function splitTips(bodyText: string): { title: string; body: string }[] {
  // Detects numbered list, e.g. "1. ...", "2. ...", or bullets, and splits.
  // Each entry can have "Tip: Detail" or "Title \n Body"
  const lines = bodyText.split("\n").map(l => l.trim()).filter(Boolean);
  let items: { title: string; body: string }[] = [];
  let regex = /^(\d+)\.\s*(.*)/;
  let current: { title: string; body: string } | null = null;

  for (let i = 0; i < lines.length; ++i) {
    const match = lines[i].match(regex);
    if (match) {
      // Push existing
      if (current) items.push(current);
      current = { title: match[2], body: "" };
    } else if (current) {
      // Attach to current body
      if (current.body) current.body += " ";
      current.body += lines[i];
    }
  }
  if (current) items.push(current);
  // If nothing matched, fallback: treat every line as a tip title
  if (items.length === 0) {
    return lines.map((l) => ({ title: l, body: "" }));
  }
  return items;
}

export default function InfographicTemplate3({ content }: { content: GraphicContent }) {
  // Parse content and allow fallback to defaults if not enough tips
  const tips = splitTips(content.bodyText);
  const nItems = tips.length || 10;

  return (
    <div
      style={{
        width: 1200,
        height: 1500,
        background: COLORS.accent2,
        borderRadius: BOX_RADIUS,
        boxShadow: BOX_SHADOW,
        padding: OUTER_PADDING,
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
      }}
      className="relative font-sans"
    >
      {/* HERO */}
      <header className="w-full mb-10" style={{ textAlign: "center" }}>
        <h1
          style={{
            fontFamily: "Montserrat, Arial, Helvetica, sans-serif",
            fontWeight: 700,
            fontSize: 72,
            letterSpacing: "0.02em",
            color: COLORS.primary,
            marginBottom: 8,
          }}
        >
          {content.title}
        </h1>
        {content.subtitle && (
          <p
            style={{
              fontFamily: "Open Sans, Arial, Helvetica, sans-serif",
              fontSize: 28,
              color: COLORS.primary,
              fontWeight: 400,
              letterSpacing: "0.01em",
            }}
          >
            {content.subtitle}
          </p>
        )}
      </header>

      {/* GRID */}
      <main
        className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-7 flex-1 mb-12"
        style={{
          gap: GUTTER,
        }}
      >
        {tips.map((tip, idx) => {
          const border =
            idx % 2 === 0
              ? `2px solid ${COLORS.secondary}`
              : `2px solid ${COLORS.primary}`;
          return (
            <section
              className="bg-white flex flex-col p-7 justify-start"
              key={idx}
              style={{
                borderRadius: BOX_RADIUS,
                boxShadow: BOX_SHADOW,
                border,
                minHeight: 164,
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Number circle */}
              <div
                className="flex items-center justify-center mb-3"
                style={{
                  width: CIRCLE_SIZE,
                  height: CIRCLE_SIZE,
                  borderRadius: "50%",
                  background: COLORS.accent1,
                  color: "#fff",
                  fontFamily: "Montserrat, Arial, Helvetica, sans-serif",
                  fontWeight: 700,
                  fontSize: 20,
                  marginBottom: 16,
                  boxShadow: "0 2px 8px #f3c23a29",
                  position: "absolute",
                  top: 24,
                  left: 24,
                  zIndex: 2,
                }}
              >
                {idx + 1}
              </div>
              {/* Section content */}
              <div style={{ marginLeft: 56, minHeight: 40 }}>
                <h2
                  style={{
                    fontFamily: "'Roboto Condensed', Arial, Helvetica, sans-serif",
                    fontWeight: 700,
                    fontSize: 32,
                    color: COLORS.primary,
                    marginBottom: 8,
                    lineHeight: 1.22,
                  }}
                >
                  {tip.title || `Tip ${idx + 1}`}
                </h2>
                {tip.body && (
                  <p
                    style={{
                      fontFamily: "Open Sans, Arial, Helvetica, sans-serif",
                      fontWeight: 400,
                      fontSize: 26,
                      lineHeight: 1.5,
                      color: "#222",
                      marginBottom: 0,
                    }}
                  >
                    {tip.body}
                  </p>
                )}
              </div>
            </section>
          );
        })}
      </main>

      {/* CTA */}
      <footer className="w-full mt-auto">
        <div
          style={{
            borderRadius: 6,
            background: COLORS.primary,
            color: "#fff",
            padding: "18px 26px",
            fontFamily: "Open Sans, Arial, Helvetica, sans-serif",
            fontWeight: 600,
            fontSize: 28,
            textAlign: "center",
            margin: "0 auto",
            maxWidth: 740,
            boxShadow: BOX_SHADOW,
            letterSpacing: "0.01em",
            lineHeight: 1.32,
          }}
        >
          {content.accentColor
            ? (
              // If CTA is user-filled, show that, else fallback.
              content.subtitle ||
              "Join my free masterclass on growing your first 50 000 followers → Thursday 3 pm BST"
            )
            : "Join my free masterclass on growing your first 50 000 followers → Thursday 3 pm BST"}
        </div>
      </footer>

      {/* Responsive styles */}
      <style>{`
        @media (max-width: 800px) {
          .grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 600px) {
          .grid {
            grid-template-columns: 1fr !important;
          }
          h1 {
            font-size: 44px !important;
          }
          h2 {
            font-size: 22px !important;
          }
          p {
            font-size: 18px !important;
          }
        }
      `}</style>
    </div>
  );
}
