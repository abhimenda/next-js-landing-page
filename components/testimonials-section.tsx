"use client"

import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Product Manager at TechStart",
    content:
      "TaskFlow has been a game-changer for our team. We've reduced project delivery time by 40% and team collaboration has never been better.",
    avatar: "👩‍💼",
  },
  {
    name: "Michael Chen",
    role: "CEO of CloudWorks",
    content:
      "The automation features alone have saved us hundreds of hours monthly. The interface is intuitive and the support team is exceptional.",
    avatar: "👨‍💻",
  },
  {
    name: "Emily Rodriguez",
    role: "Team Lead at DataCorp",
    content:
      "We tried several project management tools before TaskFlow. This one actually understands how modern remote teams work.",
    avatar: "👩‍🔬",
  },
]

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="px-4 py-20 sm:px-6 lg:px-8 bg-muted/30">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">Loved by teams everywhere</h2>
          <p className="text-lg text-muted-foreground">See what our customers have to say</p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="rounded-lg border border-border bg-card p-6 hover:shadow-md transition-shadow">
              <div className="mb-4 flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="fill-primary text-primary" />
                ))}
              </div>

              <p className="mb-6 text-foreground leading-relaxed">"{testimonial.content}"</p>

              <div className="flex items-center gap-3">
                <div className="text-2xl">{testimonial.avatar}</div>
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
