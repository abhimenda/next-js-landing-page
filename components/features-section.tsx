"use client"

import { Zap, Users, BarChart3, Lock, Workflow, Bell } from "lucide-react"

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description:
      "Instant updates and real-time collaboration keep your team synchronized across time zones and devices.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Built-in communication tools, mentions, and shared workspaces eliminate context switching.",
  },
  {
    icon: BarChart3,
    title: "Analytics & Insights",
    description: "Visualize project progress with comprehensive dashboards and actionable performance metrics.",
  },
  {
    icon: Lock,
    title: "Enterprise Security",
    description: "Bank-level encryption, SSO, and granular permission controls protect your data.",
  },
  {
    icon: Workflow,
    title: "Workflow Automation",
    description: "Automate repetitive tasks with customizable workflows and intelligent task assignment.",
  },
  {
    icon: Bell,
    title: "Smart Notifications",
    description: "Intelligent alerts ensure you never miss important updates without overwhelming your inbox.",
  },
]

export default function FeaturesSection() {
  return (
    <section id="features" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">Powerful features for modern teams</h2>
          <p className="text-lg text-muted-foreground">Everything you need to organize, collaborate, and deliver</p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="group rounded-lg border border-border bg-card p-6 transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
              >
                <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3 text-primary group-hover:bg-primary/20 transition-colors">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
