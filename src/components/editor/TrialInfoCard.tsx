
import { Card, CardContent } from "@/components/ui/card";
import { TrialInfo } from "@/components/graphics/TrialInfo";

interface TrialInfoCardProps {
  freeTrialCount: number;
  freeTrialLimit: number;
  subscribed: boolean;
}

export function TrialInfoCard({ freeTrialCount, freeTrialLimit, subscribed }: TrialInfoCardProps) {
  return (
    <Card className="shadow-lg bg-white/95 z-[61] border border-slate-200">
      <CardContent className="py-3">
        <TrialInfo
          freeTrialCount={freeTrialCount}
          freeTrialLimit={freeTrialLimit}
          subscribed={subscribed}
        />
      </CardContent>
    </Card>
  );
}
