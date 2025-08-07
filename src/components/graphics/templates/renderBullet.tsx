
import React from "react";
import { Lightbulb, ArrowRight, Star, BarChart2, MessageSquare, CheckCircle, Hash, Users2, Target, Zap } from "lucide-react";

export function renderBullet(block: string, color: string, key?: number) {
  let textKey = block.toLowerCase();
  let icon: React.ReactElement | null = null;
  
  if (textKey.includes("headline")) icon = <BarChart2 size={20} />;
  else if (textKey.includes("profile picture")) icon = <Users2 size={20} />;
  else if (textKey.includes("hashtags")) icon = <Hash size={20} />;
  else if (textKey.includes("hook")) icon = <Lightbulb size={20} />;
  else if (textKey.includes("featured") || textKey.includes("highlight")) icon = <Star size={20} />;
  else if (textKey.includes("call to action")) icon = <ArrowRight size={20} />;
  else if (textKey.includes("engagement")) icon = <MessageSquare size={20} />;
  else if (textKey.includes("strategy")) icon = <CheckCircle size={20} />;
  else if (textKey.includes("target")) icon = <Target size={20} />;
  else icon = <Zap size={20} />;
  
  return (
    <li key={key} style={{ 
      display: "flex", 
      alignItems: "flex-start", 
      marginBottom: 14, 
      fontSize: 25,
      lineHeight: 1.5,
    }}>
      {icon && (
        <div style={{
          background: `linear-gradient(135deg, ${color}, ${color}DD)`,
          borderRadius: "50%",
          padding: 10,
          marginRight: 18,
          marginTop: 3,
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          boxShadow: `0 4px 12px ${color}40, 0 2px 6px ${color}30`,
          border: "2px solid #fff",
        }}>
          <span style={{ 
            color: "#fff", 
            display: "flex",
            filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.2))",
          }}>
            {icon}
          </span>
        </div>
      )}
      <span style={{ 
        color: "#2D3748", 
        fontFamily: "Inter, Arial, Helvetica, sans-serif",
        fontWeight: 500,
        flex: 1,
        textShadow: "0 1px 2px rgba(0,0,0,0.05)",
      }}>
        {block.replace(/^•?\s*/, "")}
      </span>
    </li>
  );
}
