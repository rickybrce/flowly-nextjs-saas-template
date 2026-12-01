"use client";

import { useState } from "react";
import { CheckIcon } from "@heroicons/react/20/solid";

type Plan = {
  name: string;
  description: string;
  priceMonthly: string;
  priceYearly: string;
  button: string;
  featured: boolean;
  features: string[];
};

type PricingPlansProps = {
  plans: Plan[];
  labels: { monthly: string; yearly: string; yearlyNote: string; perMonth: string; popular: string };
  url: string;
};

// Pricing cards with a monthly / yearly billing switch
export default function PricingPlans({ plans, labels, url }: PricingPlansProps) {
  const [yearly, setYearly] = useState(true);

  return (
    <div>
      <div className="flex justify-center">
        <div role="radiogroup" aria-label={`${labels.monthly} / ${labels.yearly}`} className="inline-flex rounded-full bg-white/5 p-1 ring-1 ring-inset ring-white/10">
          {[false, true].map((value) => (
            <button
              key={String(value)}
              type="button"
              role="radio"
              aria-checked={yearly === value}
              onClick={() => setYearly(value)}
              className={`flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition ${
                yearly === value ? "bg-white text-slate-950" : "text-white/70 hover:text-white"
              }`}
            >
              {value ? labels.yearly : labels.monthly}
              {value && (
                <span className={`rounded-full px-2 py-0.5 text-[11px] ${yearly ? "bg-brand text-on-brand" : "bg-accent/20 text-accent"}`}>
                  {labels.yearlyNote}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`relative flex flex-col rounded-3xl p-8 ${
              plan.featured
                ? "bg-gradient-to-b from-brand/25 to-white/[0.03] ring-2 ring-brand"
                : "bg-white/[0.03] ring-1 ring-inset ring-white/10"
            }`}
          >
            {plan.featured && (
              <span className="absolute -top-3 left-8 rounded-full bg-brand px-3 py-1 text-xs font-semibold text-on-brand">{labels.popular}</span>
            )}
            <h3 className="font-display text-xl font-semibold text-white">{plan.name}</h3>
            <p className="mt-2 text-sm text-white/60">{plan.description}</p>
            <p className="mt-8 flex items-baseline gap-2">
              <span className="font-display text-5xl font-semibold tracking-tight text-white">{yearly ? plan.priceYearly : plan.priceMonthly}</span>
              <span className="text-sm text-white/50">{labels.perMonth}</span>
            </p>
            <a
              href={url}
              className={`mt-8 block rounded-xl px-5 py-3 text-center text-sm font-semibold transition ${
                plan.featured ? "bg-brand text-on-brand hover:brightness-110" : "bg-white/10 text-white hover:bg-white/15"
              }`}
            >
              {plan.button}
            </a>
            <ul className="mt-8 space-y-3 text-sm text-white/75">
              {plan.features.map((f) => (
                <li key={f} className="flex gap-3">
                  <CheckIcon className="h-5 w-5 flex-none text-accent" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
