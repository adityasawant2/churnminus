import { Brain, Heart, TrendingUp, Target, Sparkles } from "lucide-react"

export function AIvsHuman() {
  const advantages = [
    {
      icon: Brain,
      title: "Account-Level Research",
      description: "Prospect research and segment narratives guide AI so it stays relevant.",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      icon: Heart,
      title: "Human-in-the-Loop QA",
      description: "We review messaging and replies for brand, tone, and compliance.",
      gradient: "from-pink-500 to-rose-500",
    },
    {
      icon: TrendingUp,
      title: "Deliverability Discipline",
      description: "Warmup, rotation, throttling, and monitoring to scale safely.",
      gradient: "from-green-500 to-emerald-500",
    },
    {
      icon: Target,
      title: "Brand Alignment",
      description: "Messaging tuned to your positioning and ICP pains, not generic scripts.",
      gradient: "from-purple-500 to-violet-500",
    },
  ]

  return (
    <div className="relative bg-slate-900 p-12 rounded-2xl border border-slate-700/50 shadow-2xl overflow-hidden">
      <div className="relative z-10">
        <div className="text-center space-y-6 mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles className="h-8 w-8 text-orange-500" />
            <h3 className="text-4xl font-bold text-white">AI Sends Messages. We Create Pipeline.</h3>
          </div>
          <p className="text-xl text-slate-200 max-w-3xl mx-auto leading-relaxed">
            Raw AI is noisy. Our systems blend automation with strategy to book meetings.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {advantages.map((item, index) => {
            const Icon = item.icon
            return (
              <div key={index} className="group relative">
                <div className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-xl border border-slate-700/50 hover:border-slate-600/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                  <div className="text-center space-y-6">
                    <div
                      className={`w-20 h-20 bg-gradient-to-br ${item.gradient} rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                    >
                      <Icon className="h-10 w-10 text-white" />
                    </div>
                    <div className="space-y-3">
                      <h4 className="text-xl font-bold text-white group-hover:text-orange-400 transition-colors duration-300">
                        {item.title}
                      </h4>
                      <p className="text-slate-200 leading-relaxed text-sm">{item.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
