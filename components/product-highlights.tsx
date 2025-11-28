"use client"

import { CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function ProductHighlights() {
  return (
    <section id="highlights" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Left: Image placeholder */}
          <div className="relative">
            <div className="aspect-square rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center overflow-hidden">
              <img
                src="/project-management-dashboard.png"
                alt="TaskFlow Dashboard"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-6 -right-6 rounded-lg bg-white dark:bg-slate-900 p-4 shadow-lg border border-border max-w-xs">
              <p className="text-sm font-semibold text-foreground">98% faster project delivery</p>
              <p className="text-xs text-muted-foreground mt-1">Average reduction in project timeline</p>
            </div>
          </div>

          {/* Right: Content */}
          <div>
            <div className="mb-6 inline-block rounded-full bg-secondary/10 px-4 py-2">
              <span className="text-sm font-medium text-secondary">Why TaskFlow</span>
            </div>

            <h2 className="mb-6 text-3xl font-bold text-foreground sm:text-4xl">Experience the difference</h2>

            <p className="mb-8 text-lg text-muted-foreground leading-relaxed">
              TaskFlow combines powerful project management with intuitive design. Manage tasks, track progress, and
              collaborate seamlessly all in one platform.
            </p>

            <ul className="mb-8 space-y-4">
              {[
                "Unlimited projects and team members",
                "Advanced automation and workflows",
                "Real-time collaboration features",
                "Detailed analytics and reporting",
                "24/7 customer support",
              ].map((item, index) => (
                <li key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                  <span className="text-foreground">{item}</span>
                </li>
              ))}
            </ul>

            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Explore Full Features
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
