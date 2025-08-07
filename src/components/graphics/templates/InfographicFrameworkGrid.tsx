
import React from "react";
import { ArrowRight } from "lucide-react";
import type { GraphicContent } from "@/types/graphic";
import { RenderHeroTitle } from "./RenderHeroTitle";
import { FrameworkGridBox } from "./FrameworkGridBox";
import { parsePlaybook } from "./parsePlaybook";

const COLORS = {
  navy: "#0A1628",
  darkNavy: "#071018",
  green: "#2ECC71",
  amber: "#F39C12", 
  mauve: "#9B59B6",
  ltGrey: "#F8FAFC",
  offWhite: "#FFFFFF",
  borderGreen: "#D5F4E6",
  borderAmber: "#FCF3CF",
  borderMauve: "#EBDEF0",
  calloutYellow: "#FEF9E7",
  gradientStart: "#667EEA",
  gradientEnd: "#764BA2",
  sophisticatedBlue: "#1E3A8A",
  elegantPurple: "#6366F1",
  modernTeal: "#0D9488",
};

const ACCENTS = [COLORS.elegantPurple, COLORS.modernTeal, COLORS.amber];
const BG_SOFT = [
  "linear-gradient(135deg, #EEF2FF 0%, #E0E7FF 100%)", 
  "linear-gradient(135deg, #F0FDFA 0%, #CCFBF1 100%)", 
  "linear-gradient(135deg, #FFFBEB 0%, #FEF3C7 100%)"
];
const BORDER_SOFT = ["#C7D2FE", "#A7F3D0", "#FDE68A"];

export default function InfographicFrameworkGrid({ content }: { content: GraphicContent }) {
  const heroText = content.title || "How To {H}Master{/H} LinkedIn In 2025";
  const heroSubtitle = content.subtitle || "A Six-Part Playbook For Founders & Operators";
  const playbook = parsePlaybook(content);

  return (
    <div
      style={{
        width: 1200,
        height: 1500,
        background: `linear-gradient(135deg, #FAFBFC 0%, #F1F5F9 50%, #E2E8F0 100%)`,
        borderRadius: 24,
        boxShadow: "0 25px 80px rgba(0,0,0,0.18), 0 10px 30px rgba(0,0,0,0.12)",
        padding: 64,
        display: "flex",
        flexDirection: "column",
        boxSizing: "border-box",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Enhanced decorative elements */}
      <div
        style={{
          position: "absolute",
          top: -120,
          right: -120,
          width: 400,
          height: 400,
          background: `radial-gradient(circle, ${COLORS.elegantPurple}15 0%, ${COLORS.gradientEnd}08 50%, transparent 100%)`,
          borderRadius: "50%",
          filter: "blur(80px)",
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -180,
          left: -180,
          width: 500,
          height: 500,
          background: `radial-gradient(circle, ${COLORS.modernTeal}12 0%, ${COLORS.amber}06 50%, transparent 100%)`,
          borderRadius: "50%",
          filter: "blur(100px)",
          zIndex: 0,
        }}
      />

      {/* Sophisticated hero section */}
      <header
        style={{
          width: "100%",
          marginBottom: 48,
          textAlign: "center",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div
          style={{
            background: `linear-gradient(135deg, ${COLORS.sophisticatedBlue}, ${COLORS.elegantPurple})`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            marginBottom: 20,
            position: "relative",
          }}
        >
          <RenderHeroTitle text={heroText} />
          {/* Subtle glow effect behind title */}
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: "120%",
              height: "120%",
              background: `radial-gradient(ellipse, ${COLORS.elegantPurple}08 0%, transparent 70%)`,
              zIndex: -1,
              borderRadius: "50%",
              filter: "blur(30px)",
            }}
          />
        </div>
        <div
          style={{
            fontFamily: "Inter, Arial, Helvetica, sans-serif",
            fontWeight: 500,
            fontSize: 32,
            color: COLORS.sophisticatedBlue,
            letterSpacing: "0.01em",
            marginBottom: 32,
            textAlign: "center",
            opacity: 0.9,
            lineHeight: 1.3,
          }}
        >
          {heroSubtitle}
        </div>
        {/* Enhanced decorative line with gradient */}
        <div
          style={{
            width: 120,
            height: 6,
            background: `linear-gradient(90deg, ${COLORS.elegantPurple}, ${COLORS.modernTeal}, ${COLORS.amber})`,
            borderRadius: 3,
            margin: "0 auto",
            boxShadow: `0 2px 12px ${COLORS.elegantPurple}30`,
          }}
        />
      </header>

      {/* Enhanced grid with better spacing */}
      <main
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "48px 56px",
          marginBottom: 56,
          position: "relative",
          zIndex: 1,
        }}
      >
        {playbook.map((item, idx) => {
          const accent = ACCENTS[idx % 3];
          const bgSoft = BG_SOFT[idx % 3];
          const borderSoft = BORDER_SOFT[idx % 3];
          return (
            <FrameworkGridBox
              key={idx}
              accent={accent}
              bgSoft={bgSoft}
              borderSoft={borderSoft}
              idx={idx}
              item={item}
            />
          );
        })}
      </main>

      {/* Sophisticated CTA footer */}
      <footer style={{ width: "100%", marginTop: "auto", position: "relative", zIndex: 1 }}>
        <div
          style={{
            borderRadius: 16,
            background: `linear-gradient(135deg, ${COLORS.sophisticatedBlue} 0%, ${COLORS.darkNavy} 50%, ${COLORS.navy} 100%)`,
            color: "#fff",
            padding: "32px 48px",
            fontFamily: "Inter, Arial, Helvetica, sans-serif",
            fontWeight: 600,
            fontSize: 28,
            textAlign: "center",
            margin: "0 auto",
            maxWidth: 1000,
            boxShadow: "0 20px 60px rgba(30, 58, 138, 0.4), 0 8px 20px rgba(30, 58, 138, 0.2)",
            letterSpacing: "0.005em",
            lineHeight: 1.4,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 24,
            border: `1px solid ${COLORS.elegantPurple}40`,
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Enhanced background glow */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: `linear-gradient(135deg, ${COLORS.elegantPurple}15, ${COLORS.modernTeal}10)`,
              zIndex: 0,
            }}
          />
          {/* Animated accent line */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 4,
              background: `linear-gradient(90deg, ${COLORS.elegantPurple}, ${COLORS.modernTeal}, ${COLORS.amber})`,
              zIndex: 1,
            }}
          />
          <ArrowRight 
            size={32} 
            style={{ 
              marginRight: 8, 
              color: COLORS.amber, 
              flexShrink: 0, 
              zIndex: 1,
              filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.3))",
            }} 
          />
          <span style={{ position: "relative", zIndex: 1 }}>
            {"Join my free masterclass on growing your first 50,000 followers on Thursday at 3pm BST"}
          </span>
        </div>
      </footer>
    </div>
  );
}
