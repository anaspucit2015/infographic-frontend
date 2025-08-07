
import React from "react";
import { Lightbulb } from "lucide-react";

const COLORS = {
  amber: "#F39C12",
  calloutYellow: "#FFFBEB",
  gradientStart: "#F59E0B",
  gradientEnd: "#D97706",
  sophisticatedAmber: "#F59E0B",
};

export function CalloutBox({ children }: { children: React.ReactNode }) {
  return (
    <div style={{
      background: `linear-gradient(135deg, ${COLORS.calloutYellow} 0%, #FEF3C7 100%)`,
      color: "#92400E",
      fontFamily: "Inter, Arial, Helvetica, sans-serif",
      fontWeight: 600,
      fontSize: 22,
      padding: "20px 28px",
      borderRadius: 16,
      marginTop: 20,
      marginBottom: 12,
      display: "flex",
      alignItems: "center",
      gap: 16,
      border: `3px solid ${COLORS.sophisticatedAmber}40`,
      boxShadow: "0 8px 25px rgba(245, 158, 11, 0.2), 0 3px 10px rgba(245, 158, 11, 0.15)",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Enhanced background glow */}
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: `linear-gradient(135deg, ${COLORS.sophisticatedAmber}08, ${COLORS.gradientEnd}05)`,
        zIndex: 0,
      }} />
      
      {/* Premium icon container */}
      <div style={{
        background: `linear-gradient(135deg, ${COLORS.sophisticatedAmber}, ${COLORS.gradientEnd})`,
        borderRadius: "50%",
        padding: 10,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        boxShadow: "0 4px 16px rgba(245, 158, 11, 0.4), 0 2px 6px rgba(245, 158, 11, 0.2)",
        position: "relative",
        zIndex: 1,
        border: "2px solid #fff",
      }}>
        <Lightbulb size={20} color="#fff" style={{ filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.2))" }} />
      </div>
      
      <span style={{ 
        position: "relative", 
        zIndex: 1, 
        lineHeight: 1.4,
        textShadow: "0 1px 2px rgba(0,0,0,0.05)",
      }}>
        {children}
      </span>
    </div>
  );
}
