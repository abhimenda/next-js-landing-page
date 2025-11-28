"use client"

import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"

const plans = [
  {
    name: "Starter",
    price: "$29",
    period: "/month",
    description: "Perfect for small teams getting started",
    features: ["Up to 10 team members", "Unlimited projects", "Basic automation", "Email support", "5 GB storage"],
    cta: "Get Started",
    variant: "outline" as const,
  },
  {
    name: "Professional",
    price: "$79",
    period: "/month",
    description: "For growing teams with advanced needs",
    features: [
      "Up to 50 team members",
      "Unlimited projects",
      "Advanced automation",
      "Priority support",
      "200 GB storage",
      "Custom workflows",
      "Advanced analytics",
    ],
    cta: "Start Free Trial",
    variant: "default" as const,
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "pricing",
    description: "For large organizations with unique needs",
    features: [
      "Unlimited team members",
      "Unlimited projects",
      "Custom automation",
      "24/7 phone support",
      "Unlimited storage",
      "SSO & advanced security",
      "Dedicated account manager",
    ],
    cta: "Contact Sales",
    variant: "outline" as const,
  },
]

export default function PricingSection() {
  return (
    <section id="pricing" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">Simple, transparent pricing</h2>
          <p className="text-lg text-muted-foreground">Choose the perfect plan for your team</p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-lg border p-8 transition-all ${
                plan.highlighted
                  ? "border-primary bg-primary/5 shadow-lg shadow-primary/10"
                  : "border-border bg-card hover:border-primary/30"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-semibold text-primary-foreground">
                  Most Popular
                </div>
              )}

              <div className="mb-6">
                <h3 className="mb-2 text-xl font-bold text-foreground">{plan.name}</h3>
                <p className="text-sm text-muted-foreground">{plan.description}</p>
              </div>

              <div className="mb-6">
                <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                <span className="text-muted-foreground">/{plan.period}</span>
              </div>

              <Button className="w-full mb-8" variant={plan.variant} size="lg">
                {plan.cta}
              </Button>

              <ul className="space-y-4">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-primary flex-shrink-0" />
                    <span className="text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
