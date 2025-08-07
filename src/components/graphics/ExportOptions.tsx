import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Link } from "react-router-dom";

export function ExportOptions({
  graphic,
  onExport,
  trialLimit,
  usageCount,
  subscribed,
}: {
  graphic: any;
  onExport?: () => boolean;
  trialLimit?: number;
  usageCount?: number;
  subscribed?: boolean;
}) {
  const [exported, setExported] = useState(false);

  const handleExport = () => {
    if (onExport) {
      const ok = onExport();
      if (!ok) return;
    }
    setExported(true);
    setTimeout(() => setExported(false), 2000);
  };

  // If not subscribed and used up, block
  const isBlocked = !subscribed && trialLimit && usageCount !== undefined && usageCount >= trialLimit;

  return (
    <div>
      <Button
        onClick={handleExport}
        disabled={isBlocked}
        className="w-full"
        variant={isBlocked ? "outline" : "default"}
      >
        {isBlocked ? (
          <span>
            Subscribe to export
            <Link
              to="/subscribe"
              className="ml-2 underline text-blue-700 inline-block"
            >
              Upgrade
            </Link>
          </span>
        ) : (
          "Export Infographic"
        )}
      </Button>
      {exported && (
        <div className="text-green-600 mt-2 text-sm text-center">
          Infographic exported!
        </div>
      )}
      {isBlocked && (
        <div className="text-xs mt-2 text-center text-red-500">
          Free trial limit reached. <Link className="underline" to="/subscribe">Subscribe for unlimited export</Link>
        </div>
      )}
    </div>
  );
}
