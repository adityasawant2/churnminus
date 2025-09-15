import { Check, Shield, Users, Zap, Award } from "lucide-react"

export function BenefitsGrid() {
  const benefits = [
    {
      icon: Shield,
      title: "Increase Retention",
      description: "Reduce churn and increase conversions with value-first content that keeps customers engaged",
      color: "text-orange-600",
    },
    {
      icon: Award,
      title: "Build Credibility",
      description: "Establish trust and authority in your product through expert insights",
      color: "text-orange-600",
    },
    {
      icon: Zap,
      title: "Consistent Engagement",
      description: "Create regular touchpoints with minimal effort from your team",
      color: "text-orange-600",
    },
    {
      icon: Users,
      title: "Thought Leadership",
      description: "Position your SaaS as an industry leader and trusted advisor",
      color: "text-orange-600",
    },
  ]

  return (
    <div className="bg-slate-900 p-12 rounded-2xl border border-slate-700 shadow-lg">
      <div className="text-center mb-12">
        <h3 className="text-3xl font-bold text-white mb-4">Why Work With Us?</h3>
        <p className="text-slate-300 text-lg max-w-2xl mx-auto">
          Transform your customer relationships with strategic newsletter content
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
