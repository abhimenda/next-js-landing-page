"use client"

import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden px-4 py-20 sm:px-6 lg:px-8">
      {/* Background gradient effect */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />

      <div className="mx-auto max-w-4xl text-center">
        <div className="mb-6 inline-block rounded-full bg-secondary/10 px-4 py-2">
          <span className="text-sm font-medium text-secondary">✨ Introducing TaskFlow Pro</span>
        </div>

        <h1 className="mb-6 text-balance text-4xl font-bold leading-tight text-foreground sm:text-5xl lg:text-6xl">
          Superfast task management for every team
        </h1>

        <p className="mb-8 text-balance text-lg leading-relaxed text-muted-foreground sm:text-xl">
          Streamline collaboration, automate workflows, and deliver projects faster. TaskFlow brings your entire team on
          the same page.
        </p>

        <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
            Start Free Trial
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <Button size="lg" variant="outline" className="border-border hover:bg-muted bg-transparent">
            Watch Demo
          </Button>
        </div>

        {/* Social proof */}
        <div className="mt-12 flex flex-col items-center gap-4 text-sm text-muted-foreground">
          <p>Trusted by leading teams worldwide</p>
          <div className="flex flex-wrap justify-center gap-6">
            <span className="font-semibold text-foreground">Techstartup</span>
            <span className="font-semibold text-foreground">DataCorp</span>
            <span className="font-semibold text-foreground">CloudWorks</span>
            <span className="font-semibold text-foreground">InnovateLabs</span>
          </div>
        </div>
      </div>
    </section>
  )
}
