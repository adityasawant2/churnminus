import Image from "next/image"

export function FounderStory() {
  return (
    <section className="bg-background px-4 py-20 sm:py-24 sm:px-6 lg:px-8 border-t border-border">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="order-1 lg:order-none">
            <div className="relative">
              <Image
                src="/photo.png"
                alt="Founder portrait"
                width={640}
                height={640}
                className="w-full h-auto rounded-2xl border border-border shadow-xl object-cover"
                priority
              />
              <div className="absolute -bottom-3 -right-3 h-16 w-16 rounded-xl bg-gradient-to-br from-primary/30 to-accent/30 blur-lg" />
            </div>
          </div>
          <div>
            <div className="space-y-5">
              <div className="inline-flex items-center rounded-full border border-border bg-card/50 px-3 py-1 text-sm text-muted-foreground">
                Founder’s Story
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground leading-tight">
                Built to earn trust, not just clicks
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
              I started ChurnMinus after seeing great SaaS products lose customers—not for lack of features, but for lack of trust.
               Newsletters became the bridge: a consistent, value-first way to educate, empathize, and build genuine relationships at scale
              .Has working experience in Both Saas Case Study Ghostwriting and Software Engineering so i have the both a
              developer mindset and copywriting skills to create newsletters that not only educate but also build trust.
              </p>
              <div className="pt-2">
                <div className="text-foreground font-semibold">Aditya Sawant</div>
                <div className="text-muted-foreground text-sm">Founder, ChurnMinus</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}


