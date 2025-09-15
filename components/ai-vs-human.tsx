import { Brain, Heart, TrendingUp, Target, Sparkles } from "lucide-react"

export function AIvsHuman() {
  const advantages = [
    {
      icon: Brain,
      title: "Deep Customer Insight",
      description: "Through research & strategy, we understand your SaaS customers better than AI can.",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      icon: Heart,
      title: "Trust Building",
      description: "AI generates text; we create genuine connection and loyalty.",
      gradient: "from-pink-500 to-rose-500",
    },
    {
      icon: TrendingUp,
      title: "Industry Insight",
      description: "We bring SaaS trend knowledge, psychology, and positioning.",
      gradient: "from-green-500 to-emerald-500",
    },
    {
      icon: Target,
      title: "Brand Alignment",
      description: "Every newsletter matches your brand's voice and values.",
      gradient: "from-purple-500 to-violet-500",
    },
  ]

  return (
    <div className="relative bg-slate-900 p-12 rounded-2xl border border-slate-700/50 shadow-2xl overflow-hidden">
      <div className="relative z-10">
        <div className="text-center space-y-6 mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles className="h-8 w-8 text-orange-500" />
            <h3 className="text-4xl font-bold text-white">AI Writes Emails. We Build Relationships.</h3>
          </div>
          <p className="text-xl text-slate-200 max-w-3xl mx-auto leading-relaxed">
            Why AI can't replace the human touch in newsletter creation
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
