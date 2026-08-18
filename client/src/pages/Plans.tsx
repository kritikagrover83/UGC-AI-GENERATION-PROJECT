import { Check, Sparkles, Star, Zap } from "lucide-react";
import { PrimaryButton, GhostButton } from "../components/Buttons";
import { plansData } from "../assets/dummy-data";
import { useState } from "react";

const Plans = () => {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const handlePlanClick = (planName: string) => {
    setSelectedPlan(planName);
  };

  return (
    <div className="min-h-screen px-6 pb-20 pt-28 text-white md:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-violet-300">
            Flexible pricing
          </p>
          <h1 className="text-3xl font-semibold md:text-5xl">
            Choose a plan for your next content sprint
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-gray-300">
            Create product visuals, lifestyle scenes, and short-form UGC videos
            with powerful AI modeling and fast output.
          </p>
        </div>

        <div className="mb-12 grid gap-4 md:grid-cols-3">
          {plansData.map((plan) => (
            <div
              key={plan.id}
              className={`rounded-[28px] border p-6 shadow-lg ${
                plan.popular
                  ? "border-violet-500/50 bg-gradient-to-b from-violet-600/20 via-violet-500/8 to-black/20"
                  : "border-white/10 bg-white/5"
              }`}
            >
              <div className="mb-5 flex items-start justify-between">
                <div>
                  <p className="text-lg font-semibold">{plan.name}</p>
                  <p className="mt-2 text-sm text-gray-400">{plan.desc}</p>
                </div>
                {plan.popular && (
                  <span className="rounded-full border border-violet-400/30 bg-violet-500/10 px-2 py-1 text-[10px] uppercase tracking-[0.2em] text-violet-200">
                    Popular
                  </span>
                )}
              </div>

              <div className="mb-6 flex items-end gap-2">
                <span className="text-4xl font-semibold">{plan.price}</span>
                <span className="pb-1 text-sm text-gray-400">/ month</span>
              </div>

              <div className="mb-6 rounded-2xl border border-white/10 bg-black/15 p-3 text-sm text-gray-200">
                <span className="font-medium text-white">{plan.credits}</span>{" "}
                credits included
              </div>

              <ul className="space-y-3 text-sm text-gray-300">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <span className="mt-0.5 rounded-full bg-violet-500/15 p-1 text-violet-300">
                      <Check className="size-3.5" />
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                {plan.popular ? (
                  <PrimaryButton
                    type="button"
                    disabled={selectedPlan === plan.name}
                    onClick={() => handlePlanClick(plan.name)}
                    className="w-full rounded-2xl py-3 text-base disabled:cursor-not-allowed disabled:opacity-80"
                  >
                    {selectedPlan === plan.name ? "Coming soon" : "Start Pro"}
                  </PrimaryButton>
                ) : (
                  <GhostButton
                    type="button"
                    disabled={selectedPlan === plan.name}
                    onClick={() => handlePlanClick(plan.name)}
                    className="w-full rounded-2xl py-3 text-base disabled:cursor-not-allowed disabled:opacity-80"
                  >
                    {selectedPlan === plan.name ? "Coming soon" : "Choose plan"}
                  </GhostButton>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-[28px] border border-white/10 bg-gradient-to-r from-violet-600/20 to-indigo-500/10 p-8 md:p-10">
          <div className="grid gap-6 md:grid-cols-[1.2fr_0.8fr] md:items-center">
            <div>
              <p className="mb-3 text-xs uppercase tracking-[0.24em] text-violet-200">
                Why teams choose us
              </p>
              <h2 className="text-2xl font-semibold md:text-3xl">
                Built for creators, marketers, and product teams
              </h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-3 md:grid-cols-1 xl:grid-cols-3">
              {[
                { icon: Sparkles, label: "Fast output" },
                { icon: Zap, label: "High quality" },
                { icon: Star, label: "Reliable" },
              ].map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="rounded-2xl border border-white/10 bg-black/20 p-4 text-center"
                >
                  <Icon className="mx-auto mb-3 size-5 text-violet-300" />
                  <p className="text-sm text-gray-200">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Plans;
