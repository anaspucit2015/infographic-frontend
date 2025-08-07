import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NavBar } from "@/components/NavBar";
import FooterPage from "@/components/Footer";

export default function SubscribePage() {
  const [step, setStep] = useState<"main" | "thankyou">("main");
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");

  // Simulated payment flow for Stripe (replace with real Stripe integration in production)
  const handleStripeSubscribe = () => {
    localStorage.setItem("isSubscribed", "true");
    setStep("thankyou");
  };

  const priceDisplay =
    billing === "monthly" ? (
      <>
        <span className="text-2xl font-bold">$15</span>
        <span className="text-base ml-2">/month</span>
      </>
    ) : (
      <>
        <span className="text-2xl font-bold">$10</span>
        <span className="text-base ml-2">/month</span>
        <span className="ml-2 text-sm text-green-600 font-semibold">
          ($120 billed yearly)
        </span>
      </>
    );

  return (
    <>
      <NavBar />
      <div className="min-h-screen bg-background py-10 flex flex-col">
        <div className="w-full max-w-lg mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>
                <span className="text-blue-800 font-extrabold tracking-tight">
                  Li Pro
                </span>{" "}
                Subscription
              </CardTitle>
            </CardHeader>
            <CardContent>
              {step === "main" ? (
                <>
                  <div className="flex justify-center gap-4 mb-6">
                    <Button
                      variant={billing === "monthly" ? "default" : "outline"}
                      onClick={() => setBilling("monthly")}
                    >
                      Monthly
                    </Button>
                    <Button
                      variant={billing === "yearly" ? "default" : "outline"}
                      onClick={() => setBilling("yearly")}
                    >
                      Yearly{" "}
                      <span className="ml-2 text-xs text-green-700 font-semibold">
                        (Save 33%)
                      </span>
                    </Button>
                  </div>
                  <div className="mb-4 flex items-center justify-center">
                    {priceDisplay}
                  </div>
                  <ul className="list-disc pl-5 mt-2 text-base text-muted-foreground mb-4">
                    <li>First 5 graphics are free</li>
                    <li>Unlimited infographics, carousels & simple graphics</li>
                    <li>No watermark. High-quality PNG & PDF export</li>
                    <li>All templates unlocked</li>
                    <li>
                      Cancel anytime. If canceled, you'll keep access until your
                      paid period ends.
                    </li>
                  </ul>

                  <div className="bg-gray-100 rounded-lg p-4 my-5">
                    <div className="mb-2 font-semibold text-gray-700">
                      Choose your payment method:
                    </div>
                    <div className="space-y-4">
                      <div>
                        <b>Credit/Debit Card (via Stripe):</b>
                        <Button
                          className="ml-4"
                          onClick={handleStripeSubscribe}
                          disabled
                          title="Live Stripe integration coming soon"
                        >
                          Subscribe Online (Coming Soon)
                        </Button>
                        <div className="text-xs mt-1 text-gray-500">
                          Stripe online payments coming soon. For now, use local
                          payment.
                        </div>
                      </div>
                      <div>
                        <b>Easypaisa, Sadapay, Nayapay, Jazzcash:</b>
                        <div className="mt-1 text-sm">
                          <ul>
                            <li>
                              <b>Send payment to:</b>{" "}
                              <span className="font-mono bg-white px-4 py-1 border rounded text-blue-900">
                                03335374130
                              </span>
                            </li>
                            <li className="mt-1">
                              <b>Monthly:</b> $15 (PKR equivalent) &nbsp; |
                              &nbsp; <b>Yearly:</b> $120 (PKR equivalent)
                            </li>
                            <li className="mt-1">
                              After payment, please{" "}
                              <b>email your payment screenshot</b> to{" "}
                              <a
                                href="mailto:duakhan80@outlook.com"
                                className="text-blue-800 underline"
                              >
                                duakhan80@outlook.com
                              </a>{" "}
                              with your account email.
                            </li>
                            <li className="mt-1">
                              <span className="text-xs text-gray-500">
                                Your subscription will be activated within 12
                                hours (usually much faster)!
                              </span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 text-xs text-muted-foreground text-center">
                    Payments for local providers are handled manually at this
                    time.
                  </div>
                </>
              ) : (
                <div className="flex flex-col items-center justify-center min-h-[300px]">
                  <p className="text-lg mb-3">
                    Thank you! Your subscription is now active.
                  </p>
                  <a href="/" className="underline text-blue-800">
                    Return to app
                  </a>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
      <FooterPage />
    </>
  );
}
