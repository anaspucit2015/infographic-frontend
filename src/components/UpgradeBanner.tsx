
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useLocation } from "react-router-dom";
import { useState } from "react";
import { X } from "lucide-react";

export function UpgradeBanner() {
  const location = useLocation();
  const [dismissed, setDismissed] = useState(false);

  // Don't show banner if already on /subscribe or if dismissed
  if (location.pathname === "/subscribe" || dismissed) return null;

  return (
    <div
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 bg-white border border-blue-300 shadow-lg rounded-full flex items-center px-8 py-4 gap-5 transition-all"
      style={{
        minWidth: 410,
        maxWidth: 600,
        width: "auto",
        fontSize: 17,
      }}
    >
      <span className="font-semibold text-blue-900 whitespace-nowrap" style={{ letterSpacing: 0 }}>
        Get unlimited high-res exports —{" "}
        <span className="text-blue-500 font-bold">Upgrade to Pro</span>
      </span>
      <Link to="/subscribe">
        <Button
          variant="default"
          className="ml-2 px-5 py-2 text-base rounded-[16px] bg-blue-500 hover:bg-blue-600 text-white font-semibold shadow"
        >
          Upgrade
        </Button>
      </Link>
      <button
        aria-label="Close"
        className="ml-1 p-1 rounded-full hover:bg-slate-100 transition"
        onClick={() => setDismissed(true)}
        style={{ lineHeight: 0, display: "flex", alignItems: "center" }}
      >
        <X size={18} className="text-blue-300 hover:text-blue-800" />
      </button>
    </div>
  );
}

