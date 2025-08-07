
import React from "react";

const COLORS = {
  sophisticatedBlue: "#1E3A8A",
  elegantPurple: "#6366F1",
  modernTeal: "#0D9488",
  navy: "#0A1628",
};

export function RenderHeroTitle({ text }: { text: string }) {
  const parts = [];
  let remain = text;
  let idx = 0;
  
  while (remain.includes("{H}")) {
    const before = remain.slice(0, remain.indexOf("{H}"));
    const afterH = remain.slice(remain.indexOf("{H}") + 3);
    const highlight = afterH.slice(0, afterH.indexOf("{/H}"));
    const afterEnd = afterH.slice(afterH.indexOf("{/H}") + 4);
    
    if (before) parts.push(
      <span key={idx++} style={{
        fontFamily: "Inter, Arial, Helvetica, sans-serif",
        fontWeight: 800,
        fontSize: 72,
        color: COLORS.navy,
        letterSpacing: "-2px",
        textShadow: "0 2px 8px rgba(0,0,0,0.1)",
      }}>
        {before}
      </span>
    );
    
    parts.push(
      <span key={idx++} style={{
        fontFamily: "Inter, Arial, Helvetica, sans-serif",
        fontWeight: 800,
        fontSize: 72,
        background: `linear-gradient(135deg, ${COLORS.elegantPurple}, ${COLORS.modernTeal})`,
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
        position: "relative",
        display: "inline-block",
        letterSpacing: "-2px",
        textShadow: "0 4px 12px rgba(99, 102, 241, 0.3)",
      }}>
        <span style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `linear-gradient(135deg, ${COLORS.elegantPurple}15, ${COLORS.modernTeal}15)`,
          borderRadius: 12,
          transform: "skewX(-3deg)",
          zIndex: -1,
          padding: "0 12px",
          margin: "0 -12px",
          boxShadow: "0 4px 20px rgba(99, 102, 241, 0.2)",
        }} />
        {highlight}
      </span>
    );
    
    remain = afterEnd;
  }
  
  if (remain) parts.push(
    <span key={idx++} style={{
      fontFamily: "Inter, Arial, Helvetica, sans-serif",
      fontWeight: 800,
      fontSize: 72,
      color: COLORS.navy,
      letterSpacing: "-2px",
      textShadow: "0 2px 8px rgba(0,0,0,0.1)",
    }}>
      {remain}
    </span>
  );
  
  return <span style={{ whiteSpace: 'pre-wrap' }}>{parts}</span>;
}
