"use client"

import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function CTASection() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl">
        <div className="relative rounded-2xl bg-gradient-to-r from-primary via-secondary to-primary/80 p-12 text-center overflow-hidden">
          {/* Background effect */}
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,white,transparent)]" />

          <div className="relative z-10">
            <h2 className="mb-4 text-3xl font-bold text-primary-foreground sm:text-4xl">
              Ready to transform your workflow?
            </h2>

            <p className="mb-8 text-lg text-primary-foreground/90">
              Join thousands of teams using TaskFlow to collaborate faster and deliver better results.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Button size="lg" className="bg-white hover:bg-gray-100 text-primary font-semibold">
                Start Your Free Trial
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary-foreground text-primary-foreground hover:bg-white/10 bg-transparent"
              >
                Schedule a Demo
              </Button>
            </div>

            <p className="mt-8 text-sm text-primary-foreground/75">No credit card required. Get started in minutes.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
