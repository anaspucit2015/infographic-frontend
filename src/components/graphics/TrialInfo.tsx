// 04/08 - Trial info component with test account support
import { useAuth } from "@/hooks/useAuth"; // 04/08 - Import auth hook

// 04/08 - Trial info props interface
interface TrialInfoProps { // 04/08 - Props interface
  freeTrialCount: number; // 04/08 - Free trial count
  freeTrialLimit: number; // 04/08 - Free trial limit
  subscribed: boolean; // 04/08 - Subscription status
}

// 04/08 - Trial info component
export const TrialInfo = ({
  freeTrialCount,
  freeTrialLimit,
  subscribed,
}: TrialInfoProps) => {
  if (subscribed) {
    return (
      <div className="p-3 bg-green-200 rounded text-green-900 mb-2 text-center text-sm">
        <b>Subscribed:</b> Unlimited infographics! Manage your subscription{" "}
        <a className="underline" href="/subscribe">
          here
        </a>
        .
      </div>
    );
  }
  if (freeTrialCount < freeTrialLimit) {
    return (
      <div className="p-3 bg-yellow-100 rounded text-yellow-900 mb-2 text-center text-sm">
        <b>Free trial:</b> {freeTrialLimit - freeTrialCount} free infographics
        left.
      </div>
    );
  }
  return (
    <div className="p-3 bg-red-100 rounded text-red-900 mb-2 text-center text-sm">
      You’ve used all {freeTrialLimit} free infographics.{" "}
      <a className="underline font-semibold" href="/subscribe">
        Subscribe
      </a>{" "}
      for unlimited use!
    </div>
  );
};

