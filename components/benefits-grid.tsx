import { Check, Shield, Users, Zap, Award } from "lucide-react"

export function BenefitsGrid() {
  const benefits = [
    {
      icon: Shield,
      title: "Safe Deliverability",
      description: "Domain warmup, inbox rotation, and throttled sending keep you out of spam.",
      color: "text-orange-600",
    },
    {
      icon: Award,
      title: "Higher Reply Quality",
      description: "Account-level research and personalization that earns positive responses.",
      color: "text-orange-600",
    },
    {
      icon: Zap,
      title: "Booked Appointments",
      description: "Inbound AI phone agent qualifies and schedules meetings automatically.",
      color: "text-orange-600",
    },
    {
      icon: Users,
      title: "Scalable Pipeline",
      description: "Spin up more inboxes and segments without adding headcount.",
      color: "text-orange-600",
    },
  ]

  return (
    <div className="bg-slate-900 p-12 rounded-2xl border border-slate-700 shadow-lg">
      <div className="text-center mb-12">
        <h3 className="text-3xl font-bold text-white mb-4">Why Choose Our AI Systems?</h3>
        <p className="text-slate-300 text-lg max-w-2xl mx-auto">
          Build a predictable flow of qualified meetings with human-in-the-loop automations
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {benefits.map((benefit, index) => {
          const Icon = benefit.icon
          return (
            <div key={index} className="group relative">
              <div className="bg-slate-800/80 backdrop-blur-sm p-8 rounded-xl border border-slate-600/50 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div
                    className={`flex-shrink-0 w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className={`h-6 w-6 ${benefit.color}`} />
                  </div>
                  <div className="space-y-3">
                    <h4 className="text-xl font-bold text-white">{benefit.title}</h4>
                    <p className="text-slate-300 leading-relaxed">{benefit.description}</p>
                  </div>
                </div>

                <div className="absolute top-4 right-4 w-6 h-6 bg-orange-500/20 rounded-full flex items-center justify-center">
                  <Check className="h-4 w-4 text-orange-600" />
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
