import { ArrowRight, TrendingDown, TrendingUp } from "lucide-react"

export function ComparisonSection() {
  return (
    <div className="p-12 rounded-2xl border border-slate-200 bg-white shadow-2xl">
      <div className="text-center mb-12">
        <h3 className="text-3xl sm:text-4xl font-bold text-black mb-3">Manual Outreach vs AI Automations</h3>
        <p className="text-slate-600 text-lg max-w-2xl mx-auto">
          Compare traditional manual prospecting with our human-in-the-loop AI systems
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-6 md:gap-10 items-stretch w-full mx-auto">
        {/* Manual Outreach */}
        <div className="relative">
          <div className="group h-full rounded-2xl border border-red-300 bg-gradient-to-br from-red-100 to-rose-200 p-6 md:p-8 shadow-lg ring-1 ring-red-200">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-200 border border-red-300">
                  <TrendingDown className="h-4 w-4 text-red-700" />
                  <span className="text-sm font-semibold text-red-800">Manual Outreach</span>
                </div>
              </div>
            </div>

            <div className="space-y-5 mb-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-red-800">Manual Work</span>
                  <span className="text-sm font-semibold text-red-800">80%</span>
                </div>
                <div className="h-3 w-full rounded-full bg-red-200 overflow-hidden">
                  <div className="h-full w-[80%] rounded-full bg-gradient-to-r from-red-600 to-rose-600"></div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-red-800">Scalability</span>
                  <span className="text-sm font-semibold text-red-800">20%</span>
                </div>
                <div className="h-3 w-full rounded-full bg-red-200 overflow-hidden">
                  <div className="h-full w-[20%] rounded-full bg-gradient-to-r from-red-400 to-rose-400"></div>
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-red-300 bg-red-100 p-4 text-center">
              <p className="text-sm font-medium text-red-800">Low throughput • Missed replies • Inconsistent pipeline</p>
            </div>
          </div>
        </div>

        {/* Middle arrow */}
        <div className="flex items-center justify-center my-2 md:my-0 px-2">
          <div className="rounded-full border border-orange-400/30 bg-orange-500/10 p-3 md:p-4 shadow-inner">
            <ArrowRight className="h-6 w-6 md:h-8 md:w-8 text-orange-400" />
          </div>
        </div>

        {/* Our AI Approach */}
        <div className="relative">
          <div className="group h-full rounded-2xl border border-emerald-300 bg-gradient-to-br from-emerald-100 to-green-200 p-6 md:p-8 shadow-lg ring-1 ring-emerald-200">
            <div className="flex items-center justify-between mb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-200 border border-emerald-300">
                <TrendingUp className="h-4 w-4 text-emerald-700" />
                  <span className="text-sm font-semibold text-emerald-800">Our AI Approach</span>
              </div>
            </div>

            <div className="space-y-5 mb-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-emerald-800">Automation</span>
                  <span className="text-sm font-semibold text-emerald-800">80%</span>
                </div>
                <div className="h-3 w-full rounded-full bg-emerald-200 overflow-hidden">
                  <div className="h-full w-[80%] rounded-full bg-gradient-to-r from-emerald-600 to-green-600"></div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-emerald-800">Human QA</span>
                  <span className="text-sm font-semibold text-emerald-800">20%</span>
                </div>
                <div className="h-3 w-full rounded-full bg-emerald-200 overflow-hidden">
                  <div className="h-full w-[20%] rounded-full bg-gradient-to-r from-emerald-400 to-green-500"></div>
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-emerald-300 bg-emerald-100 p-4 text-center">
              <p className="text-sm font-medium text-emerald-800">More qualified meetings • Lower CPM • Predictable pipeline</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
