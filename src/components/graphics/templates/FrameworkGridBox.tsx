
import React from "react";
import { CalloutBox } from "./CalloutBox";
import { renderBullet } from "./renderBullet";

interface FrameworkGridBoxProps {
  accent: string;
  bgSoft: string;
  borderSoft: string;
  idx: number;
  item: { title: string; body: string };
}

export function FrameworkGridBox({ accent, bgSoft, borderSoft, idx, item }: FrameworkGridBoxProps) {
  const hasCallout = item.body.includes("[callout]");
  const [bodyMain, bodyCallout] = hasCallout
    ? item.body.split("[callout]")
    : [item.body];
  const bodyLines = bodyMain.split("\n").filter(line => line.trim() !== "");
  
  return (
    <section
      style={{
        background: bgSoft,
        borderRadius: 20,
        boxShadow: "0 12px 40px rgba(0,0,0,0.15), 0 4px 12px rgba(0,0,0,0.1)",
        border: `3px solid ${borderSoft}`,
        padding: "40px 42px",
        minHeight: 260,
        position: "relative",
        display: "flex",
        flexDirection: "column",
        transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
        overflow: "hidden",
        transform: "translateY(0)",
      }}
      className="hover:shadow-2xl hover:-translate-y-1"
    >
      {/* Enhanced background pattern */}
      <div style={{
        position: "absolute",
        top: 0,
        right: 0,
        width: 140,
        height: 140,
        background: `radial-gradient(circle, ${accent}12 0%, ${accent}05 50%, transparent 80%)`,
        zIndex: 0,
        borderRadius: "50%",
      }} />
      
      {/* Subtle accent line */}
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: 5,
        background: `linear-gradient(90deg, ${accent}, ${accent}80)`,
        borderRadius: "20px 20px 0 0",
        zIndex: 1,
      }} />

      {/* Premium number circle */}
      <div style={{
        position: "absolute",
        top: 28,
        left: 28,
        width: 52,
        height: 52,
        background: `linear-gradient(135deg, ${accent}, ${accent}DD)`,
        color: "#fff",
        borderRadius: "50%",
        fontFamily: "Inter, Arial, sans-serif",
        fontWeight: 700,
        fontSize: 22,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: `0 6px 20px ${accent}50, 0 3px 8px ${accent}40`,
        zIndex: 2,
        border: "4px solid #fff",
        textShadow: "0 1px 2px rgba(0,0,0,0.2)",
      }}>
        {idx + 1}
      </div>

      {/* Enhanced section title */}
      <div
        style={{
          fontFamily: "Inter, Arial, Helvetica, sans-serif",
          fontWeight: 700,
          fontSize: 34,
          color: "#1A202C",
          textAlign: "left",
          marginBottom: 24,
          lineHeight: 1.2,
          letterSpacing: "-0.03em",
          marginLeft: 72,
          minHeight: 42,
          position: "relative",
          zIndex: 1,
          textShadow: "0 1px 3px rgba(0,0,0,0.1)",
        }}
      >
        {item.title.replace(/^\d+\.\s*/, "")}
      </div>

      {/* Enhanced section body */}
      <ul style={{
        fontFamily: "Inter, Arial, Helvetica, sans-serif",
        fontWeight: 400,
        fontSize: 25,
        color: "#2D3748",
        lineHeight: 1.6,
        marginTop: 0,
        letterSpacing: "0.005em",
        marginBottom: 0,
        marginLeft: 72,
        listStyle: "none",
        padding: 0,
        flex: 1,
        position: "relative",
        zIndex: 1,
      }}>
        {bodyLines.map((line, i) => {
          if (/^(?:•|\d+\.)\s*/.test(line.trim())) {
            return renderBullet(line, accent, i);
          }
          return <li key={i} style={{ marginBottom: 10, lineHeight: 1.5 }}>{line}</li>
        })}
      </ul>

      {/* Enhanced callout */}
      {bodyCallout && (
        <div style={{ position: "relative", zIndex: 1, marginLeft: 72 }}>
          <CalloutBox>
            {bodyCallout.trim()}
          </CalloutBox>
        </div>
      )}
    </section>
  );
}
