"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Menu, ArrowRight, ArrowDown, HelpCircle, MessageSquare, Shield, Mail, LineChart, CheckCircle, Scale, Check } from "lucide-react"
import { ComparisonSection } from "@/components/comparison-section"
import { BenefitsGrid } from "@/components/benefits-grid"
import { FounderStory } from "@/components/founder-story"
import Image from "next/image"
import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export default function HomePage() {
  const [leadOpen, setLeadOpen] = useState(false)
  const openLead = () => setLeadOpen(true)
  const closeLead = () => setLeadOpen(false)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const formData = new FormData(form)
    const payload: Record<string, any> = {
      first_name: formData.get("firstName"),
      last_name: formData.get("lastName"),
      work_email: formData.get("email"),
      company_name: formData.get("company"),
      company_website: formData.get("website"),
      role: formData.get("role") || null,
      newsletter_status: (formData.get("status") as string) || null,
      budget: (formData.get("budget") as string) || null,
      preferred_service: (formData.get("service") as string) || null,
      message: formData.get("message") || null,
      source: "website",
    }

    fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
      .then(() => setLeadOpen(false))
      .catch(() => setLeadOpen(false))
  }

  return (
    <div className="min-h-screen">
      <Dialog open={leadOpen} onOpenChange={setLeadOpen}>
        <DialogContent className="sm:max-w-xl w-[95vw] p-0 max-h-[90vh] overflow-y-auto">
          <DialogHeader className="px-4 sm:px-6 pt-5 sm:pt-6 pb-4 sm:pb-5">
            <DialogTitle>Tell us about your AI automation needs</DialogTitle>
            <DialogDescription>We’ll get back to you within 24 hours.</DialogDescription>
          </DialogHeader>
          <div className="bg-slate-100 border-t border-slate-200">
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5 p-4 sm:p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <Label htmlFor="firstName" className="mb-1 sm:mb-2 inline-block">First Name</Label>
                  <Input id="firstName" name="firstName" required placeholder="Jane" className="bg-white" />
                </div>
                <div>
                  <Label htmlFor="lastName" className="mb-1 sm:mb-2 inline-block">Last Name</Label>
                  <Input id="lastName" name="lastName" required placeholder="Doe" className="bg-white" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <Label htmlFor="email" className="mb-1 sm:mb-2 inline-block">Work Email</Label>
                  <Input id="email" type="email" name="email" required placeholder="you@company.com" className="bg-white" />
                </div>
                <div>
                  <Label htmlFor="role" className="mb-1 sm:mb-2 inline-block">Role (optional)</Label>
                  <Input id="role" name="role" placeholder="Founder, Marketing, Growth" className="bg-white" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <Label htmlFor="company" className="mb-1 sm:mb-2 inline-block">Company Name</Label>
                  <Input id="company" name="company" required placeholder="Acme Inc." className="bg-white" />
                </div>
                <div>
                  <Label htmlFor="website" className="mb-1 sm:mb-2 inline-block">Company Website</Label>
                  <Input id="website" name="website" type="url" required placeholder="https://acme.com" className="bg-white" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <Label className="mb-1 sm:mb-2 inline-block">Current outbound maturity</Label>
                  <Select name="status">
                    <SelectTrigger className="w-full bg-white">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">No outbound setup</SelectItem>
                      <SelectItem value="occasional">Some manual efforts</SelectItem>
                      <SelectItem value="improve">Ready to scale automations</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="mb-1 sm:mb-2 inline-block">Budget range</Label>
                  <Select name="budget">
                    <SelectTrigger className="w-full bg-white">
                      <SelectValue placeholder="Select budget" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="50-75">$2k–$5k / mo</SelectItem>
                      <SelectItem value="100-200">$5k–$10k / mo</SelectItem>
                      <SelectItem value="200+">$10k+ / mo</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <Label className="mb-1 sm:mb-2 inline-block">Preferred Service</Label>
                <Select name="service">
                  <SelectTrigger className="w-full bg-white">
                    <SelectValue placeholder="Choose a service" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="leadgen">AI Lead Generation</SelectItem>
                    <SelectItem value="outreach">AI Email Outreach</SelectItem>
                    <SelectItem value="inbound-agent">Inbound AI Agent (Calls)</SelectItem>
                    <SelectItem value="full-funnel">Full-Funnel Automation</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="message" className="mb-1 sm:mb-2 inline-block">Message / What are you looking for?</Label>
                <Textarea id="message" name="message" placeholder="Tell us about your goals" rows={4} className="bg-white" />
              </div>
              <div className="pt-2">
                <Button type="submit" className="w-full">Submit</Button>
              </div>
            </form>
          </div>
        </DialogContent>
      </Dialog>
      {/* Header Navigation */}
      <header className="bg-background/95 backdrop-blur-sm border-b border-border sticky top-0 z-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center">
              <Image src="/placeholder-logo.png" alt="Logo" width={200} height={48} />
            </div>
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#services" className="text-muted-foreground hover:text-foreground transition-colors">
                Solutions
              </a>
              <a href="#pricing" className="text-muted-foreground hover:text-foreground transition-colors">
                Pricing
              </a>
              <a href="#samples" className="text-muted-foreground hover:text-foreground transition-colors">
                Case Studies
              </a>
              <a href="#faq" className="text-muted-foreground hover:text-foreground transition-colors">
                FAQs
              </a>
            </nav>
            <div className="flex items-center space-x-3 sm:space-x-4">
              <Button variant="outline" size="sm" className="hidden md:inline-flex bg-transparent hover:bg-slate-900 hover:text-white" onClick={openLead}>
                Book a Call
              </Button>
              <Button size="sm" className="bg-primary hover:bg-primary/90 text-white" onClick={openLead}>
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative px-4 py-12 sm:py-16 sm:px-6 lg:px-8 bg-gradient-to-br from-background via-muted/30 to-accent/10 overflow-hidden">
        
        <div className="mx-auto max-w-7xl relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="space-y-4">
                <div className="inline-flex items-center rounded-full border border-border bg-card/60 px-3 py-1 text-sm text-muted-foreground">
                  AI Automation Agency
                </div>
                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
                  AI Automations That{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                    Book More Revenue
                  </span>
                  , Not Just Send More Messages
                </h1>
                <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
                  We build AI systems for outbound: lead generation, multi-channel email outreach, and inbound phone call agents that qualify and book appointments on autopilot.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 sm:px-8 py-4 text-base sm:text-lg group w-full sm:w-auto"
                  onClick={openLead}
                >
                  Get Started Today
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <a href="#samples">
                  <Button variant="outline" size="lg" className="px-6 sm:px-8 py-4 text-base sm:text-lg group bg-transparent w-full sm:w-auto hover:bg-slate-900 hover:text-white">
                    View Case Studies
                  </Button>
                </a>
              </div>
              
            </div>
            <div className="hidden lg:block">
              <div className="relative">
                <Image
                  src="/hero.png"
                  alt="AI automation hero visual"
                  width={800}
                  height={600}
                  className="w-full h-auto rounded-2xl shadow-2xl border border-border"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Solution Section */}
      <section className="bg-slate-900 px-4 py-20 sm:py-24 sm:px-6 lg:px-8 pt-28 sm:pt-32">
        <div className="mx-auto max-w-7xl">
          <div className="text-center space-y-6 mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-white text-balance">
              Why Most Outbound Fails (and How Our AI Systems Win)
            </h2>
          </div>

          <div className="mb-16">
            <ComparisonSection />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "The Problem",
                description:
                  "Spray-and-pray outreach burns domains and annoys prospects. Reps drown in manual research, replies are missed, and qualified buyers never reach your calendar.",
              },
              {
                title: "Our Approach",
                description:
                  "We deploy AI agents that research ideal buyers, personalize multi-step outreach, handle replies, and route hot leads to your inbound AI phone agent for instant qualification.",
              },
              {
                title: "The Result",
                description:
                  "More qualified demos booked, lower cost per meeting, and a reliable pipeline you can scale with confidence.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-slate-800/50 p-8 rounded-xl border border-slate-700 hover:border-primary/50 transition-colors"
              >
                <h3 className="text-xl font-semibold text-white mb-4">{item.title}</h3>
                <p className="text-slate-300">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Logos Section (icons only) */}
      <section aria-label="Client logos" className="bg-slate-200 px-4 py-12 sm:py-16 sm:px-6 lg:px-8 border-t border-slate-200">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-6 sm:mb-8">
            <h3 className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-slate-600">Trusted by high-growth revenue teams</h3>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-6 items-center gap-4 sm:gap-6">
            {[
              "/client1.png",
              "/client2.png",
              "/client3.jpeg",
              "/client4.png",
              "/client5.png",
              "/client6.jpeg",
            ].map((src, i) => (
              <div
                key={i}
                className="flex items-center justify-center rounded-xl border border-slate-300/60 bg-white/70 backdrop-blur-sm p-3 sm:p-4 shadow-sm hover:shadow transition-all hover:border-slate-400"
              >
                <Image
                  src={src}
                  alt="Client logo"
                  width={200}
                  height={48}
                  className="h-12 sm:h-14 w-auto grayscale opacity-80 hover:opacity-100 transition-all duration-200 ease-out"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="bg-background px-4 py-20 sm:py-24 sm:px-6 lg:px-8 border-t border-slate-200">
        <div className="mx-auto max-w-7xl">
          <div className="text-center space-y-6 mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground text-balance">How Our Automations Work</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              A proven system to identify ICPs, reach out across channels, and convert conversations into booked meetings
            </p>
          </div>

          <div className="relative">
            {/* Connecting line for desktop */}
            <div className="hidden lg:block absolute top-16 left-1/2 transform -translate-x-1/2 w-3/4 h-0.5 bg-gradient-to-r from-primary/20 via-primary to-primary/20"></div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 relative">
              {[
                {
                  number: "01",
                  title: "ICP & Data Pipeline",
                  description:
                    "Define your ICP, enrich with firmographics and technographics, and spin up compliant data sources.",
                },
                {
                  number: "02",
                  title: "AI Personalization",
                  description:
                    "Agents research each prospect, write relevant messaging, and sequence across email and LinkedIn.",
                },
                {
                  number: "03",
                  title: "Reply Handling",
                  description:
                    "AI triages replies, answers FAQs, and escalates qualified buyers to your calendar or phone agent.",
                },
                {
                  number: "04",
                  title: "Continuous Optimization",
                  description:
                    "A/B testing on messaging, inbox rotation, and deliverability monitoring for consistent performance.",
                },
              ].map((service, index) => (
                <div key={index} className="relative">
                  {/* Step number circle */}
                  <div className="flex justify-center mb-4 sm:mb-6">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold text-base sm:text-lg relative z-10 shadow-lg">
                      {service.number}
                    </div>
                  </div>

                  {/* Arrow for mobile/tablet */}
                  {index < 3 && (
                    <div className="flex justify-center my-3 sm:my-4 lg:hidden">
                      <ArrowDown className="h-5 w-5 text-primary sm:hidden" />
                      <ArrowRight className="h-6 w-6 text-primary hidden sm:block" />
                    </div>
                  )}

                  <div className="bg-card p-5 sm:p-8 rounded-xl border border-border hover:border-primary/50 transition-all hover:shadow-lg text-center">
                    <h3 className="text-xl font-semibold text-card-foreground mb-4">{service.title}</h3>
                    <p className="text-muted-foreground text-sm sm:text-base">{service.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Integrations strip */}
          <div className="mt-12">
            <div className="bg-card p-5 sm:p-6 rounded-xl border border-border">
              <div className="text-center mb-4">
                <h4 className="text-base sm:text-lg font-semibold text-card-foreground">Integrations</h4>
                <p className="text-sm text-muted-foreground mt-1">We plug into your current stack</p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
                {[
                  "HubSpot",
                  "Salesforce",
                  "Pipedrive",
                  "Apollo",
                  "Clay",
                  "Twilio",
                  "Mailgun",
                  "Zapier",
                ].map((name) => (
                  <span key={name} className="inline-flex items-center px-3 py-1 rounded-full border border-border bg-background text-sm text-muted-foreground hover:text-foreground">
                    {name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-16">
            <BenefitsGrid />
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="bg-slate-900 px-4 py-20 sm:py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center space-y-6 mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-white text-balance">Plans & Packages</h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto text-pretty">
              Choose the level of service that fits your needs and budget
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
            {[
            {
              name: "🔍 AI Lead Generation",
              price: "Custom",
              period: "/mo",
              description: "Prospect sourcing, enrichment, and verified contact data",
              features: [
                "ICP definition and dynamic list building",
                "Firmographic & technographic enrichment",
                "Deliverability-ready contact discovery",
                "Compliance guardrails (GDPR/CAN-SPAM aligned)",
              ],
            },
            {
              name: "📩 AI Email Outreach",
              price: "Custom",
              period: "/mo",
              description: "Personalized sequences, inbox rotation, and reply handling",
              features: [
                "Multi-step personalized sequences",
                "Inbox/domain warmup & rotation",
                "AI reply triage and scheduling",
                "Real-time reporting dashboard",
              ],
              popular: true,
            },
            {
              name: "📞 Inbound AI Agent + Full Funnel",
              price: "Custom",
              period: "/mo",
              description: "AI phone agent qualifies and books appointments; end-to-end automation",
              features: [
                "AI phone agent answers and qualifies inbound",
                "Calendar booking and CRM updates",
                "Routing rules and escalation",
                "Ongoing optimization and QA",
              ],
            },
            ].map((plan, index) => (
              <div
                key={index}
                className={`relative rounded-2xl border ${plan.popular ? "border-primary/60 ring-2 ring-primary/20" : "border-slate-700/80"} bg-gradient-to-b from-slate-800/70 to-slate-900/70 p-6 sm:p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <Badge className="bg-primary text-primary-foreground shadow">Most Popular</Badge>
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-white mb-2 text-center">{plan.name}</h3>
                  <p className="text-slate-300 text-center mt-2">{plan.description}</p>
                  <div className="flex items-center justify-center gap-2 mt-3">
                    <span className="text-3xl font-extrabold text-white">{plan.price}</span>
                    <span className="text-slate-400">{plan.period}</span>
                  </div>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3 text-slate-200">
                      <div className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/15 border border-emerald-500/30">
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                      </div>
                      <span className="leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="space-y-3">
                  <Button
                    className={`w-full ${plan.popular ? "bg-primary hover:bg-primary/90" : "bg-slate-700 hover:bg-slate-600"} text-white shadow-md`}
                    onClick={openLead}
                  >
                    Book a Strategy Call
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full border-slate-600 text-slate-200 hover:bg-slate-800/60"
                    onClick={openLead}
                  >
                    Request Proposal
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {/* Pricing CTA: Free Demo and Consultation */}
          <div className="mt-10 sm:mt-12 max-w-4xl mx-auto">
            <div className="relative rounded-2xl border border-slate-700/80 bg-gradient-to-b from-slate-800/70 to-slate-900/70 p-6 sm:p-10 text-center shadow-lg">
              <h3 className="text-2xl sm:text-3xl font-bold text-white">Contact Us to Book a Free Demo and Consultation</h3>
              <p className="text-slate-300 mt-3 max-w-2xl mx-auto">
                Not sure which plan fits your needs? Talk to us and we’ll recommend the best setup for your goals.
              </p>
              <div className="mt-6">
                <Button className="bg-primary hover:bg-primary/90 text-white px-6 sm:px-8 py-4 text-base sm:text-lg" onClick={openLead}>
                  Book Free Demo & Consultation
                </Button>
              </div>
            </div>
          </div>
        </div>
        <p className="text-center text-slate-400 mt-10 text-sm max-w-xl mx-auto">Pricing depends on volume, markets, data sources, and compliance requirements. We’ll scope a plan that fits your goals.</p>
      </section>

      {/* Case Studies Section */}
      <section id="samples" className="bg-background px-4 py-20 sm:py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center space-y-6 mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground text-balance">Case Studies</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              See examples of our work across different SaaS industries and niches
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {[
              {
                title: "🤖 AI SaaS",
                description: "Outreach automation delivering 42% reply rate and 38 qualified demos in 30 days.",
              },
              {
                title: "⛓️ Blockchain Startup",
                description: "AI agents sourced compliance buyers and booked 24 discovery calls in 6 weeks.",
              },
              {
                title: "💳 FinTech Startup",
                description: "Multi-inbox rotation cut spam flags by 73% while increasing meetings by 2.1x.",
              },
              {
                title: "🛡️ Cybersecurity Startup",
                description: "Inbound AI agent answered 24/7 and pre-qualified enterprise leads before routing to AEs.",
              },
            ].map((sample, index) => (
              <div
                key={index}
                className="bg-slate-200 p-6 sm:p-8 rounded-xl border border-slate-300 hover:border-primary/50 transition-all hover:shadow-lg"
              >
                <h3 className="text-xl font-semibold text-black mb-4">{sample.title}</h3>
                <p className="text-slate-700 mb-6">{sample.description}</p>
                <Button size="sm" className="bg-orange-600 text-white hover:bg-orange-700">
                  Download PDF
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI vs Agency Comparison Section - separated with contrasting background */}
      <section id="ai-vs-human" className="relative px-4 py-20 sm:py-24 sm:px-6 lg:px-8 bg-slate-900 border-t border-slate-800">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(16,185,129,0.12),transparent_40%),radial-gradient(circle_at_bottom_right,rgba(59,130,246,0.12),transparent_40%)]"></div>
        <div className="mx-auto max-w-7xl relative">
          <div className="text-center space-y-6 mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-white text-balance">
              AI Sends Messages. Our Systems Create Pipeline.
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto text-pretty">
              Why raw AI alone misses revenue — and how our human-in-the-loop systems close the gap
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* AI Generated Content */}
            <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-8 relative">
              <div className="absolute -top-4 left-8">
                <div className="bg-red-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                  AI Generated Content
                </div>
              </div>
              <div className="space-y-6 pt-4">
                <div className="flex items-start gap-4">
                  <div className="w-3 h-3 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                  <h4 className="font-semibold text-red-900 mb-2">Generic Messaging</h4>
                  <p className="text-red-700 text-sm">One-size-fits-all sequences that lack account-level context</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-3 h-3 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                  <h4 className="font-semibold text-red-900 mb-2">Surface-Level Insights</h4>
                  <p className="text-red-700 text-sm">No buyer research, weak targeting, and low intent signals</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-3 h-3 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                  <h4 className="font-semibold text-red-900 mb-2">No Brand Voice</h4>
                  <p className="text-red-700 text-sm">Robotic tone that doesn't match your market positioning</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-3 h-3 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                  <h4 className="font-semibold text-red-900 mb-2">Limited Strategy</h4>
                  <p className="text-red-700 text-sm">Ignores deliverability, sequencing, and handoff to sales</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Our Agency Approach */}
            <div className="bg-green-50 border-2 border-green-200 rounded-2xl p-8 relative">
              <div className="absolute -top-4 left-8">
                <div className="bg-green-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                  Our Agency Approach
                </div>
              </div>
              <div className="space-y-6 pt-4">
                <div className="flex items-start gap-4">
                  <div className="w-3 h-3 bg-green-600 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold text-green-900 mb-2">Deep Customer Insight</h4>
                    <p className="text-green-700 text-sm">Account-level research, intent signals, and tight ICP definition</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-3 h-3 bg-green-600 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold text-green-900 mb-2">Trust Building</h4>
                    <p className="text-green-700 text-sm">Human-in-the-loop QA ensures brand alignment and compliance</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-3 h-3 bg-green-600 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold text-green-900 mb-2">Deliverability + Targeting</h4>
                    <p className="text-green-700 text-sm">Inbox warmup, rotation, and safe sending at scale</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-3 h-3 bg-green-600 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold text-green-900 mb-2">Brand Alignment</h4>
                    <p className="text-green-700 text-sm">Messaging tuned to your positioning and segment narratives</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="relative overflow-hidden bg-white px-4 py-20 sm:py-24 sm:px-6 lg:px-8">
        {/* Solid side panels with subtle icon columns on wide screens */}
        <div aria-hidden className="pointer-events-none hidden xl:block absolute inset-y-0 left-0 w-44 border-r border-slate-300">
          <div className="absolute inset-0 bg-gradient-to-br from-background via-muted/30 to-accent/10"></div>
          
        </div>
        <div aria-hidden className="pointer-events-none hidden xl:block absolute inset-y-0 right-0 w-44 border-l border-slate-300">
          <div className="absolute inset-0 bg-gradient-to-br from-background via-muted/30 to-accent/10"></div>
          
        </div>
        <div className="mx-auto max-w-4xl relative">
          <div className="text-center space-y-6 mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-black text-balance">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-6 sm:space-y-8">
            {[
              {
                question: "What can you automate for us?",
                answer:
                  "Lead generation, multi-channel outreach, reply handling, qualification, and inbound phone call agents that book meetings directly on your calendar.",
              },
              {
                question: "How do you keep deliverability safe?",
                answer:
                  "Domain warmup, inbox rotation, throttled sending, bounce/complaint monitoring, and content checks to minimize spam risk.",
              },
              {
                question: "What tools do you integrate with?",
                answer:
                  "HubSpot, Salesforce, Pipedrive, Apollo, Clay, Customer.io, Mailgun and more — or we work within your current stack.",
              },
              {
                question: "How do you measure success?",
                answer:
                  "Qualified meetings booked, cost per meeting, reply rate, positive response rate, and pipeline created — all visible in a live dashboard.",
              },
              {
                question: "Can you customize messaging to our segments?",
                answer:
                  "Yes. We build segment-level narratives, industry hooks, and product-specific value props that resonate with each ICP.",
              },
              {
                question: "Do you support phone-based qualification?",
                answer:
                  "Yes. Our inbound AI agent picks up calls 24/7, asks discovery questions, and books qualified meetings with your team.",
              },
            ].map((faq, index) => (
              <div key={index} className="rounded-xl p-[1px] bg-gradient-to-r from-primary via-accent to-primary">
                <div className="bg-slate-200 p-6 sm:p-8 rounded-xl hover:shadow-md transition-shadow group">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="mt-1 inline-flex items-center justify-center w-7 h-7 rounded-full bg-slate-300 text-slate-700 ring-1 ring-slate-400/40">
                      <ArrowRight className="h-4 w-4" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-semibold text-black leading-snug">{faq.question}</h3>
                  </div>
                  <p className="text-slate-800 leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance Section */}
      <section className="bg-slate-900 px-4 py-20 sm:py-24 sm:px-6 lg:px-8 border-t border-slate-800">
        <div className="mx-auto max-w-6xl">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white">Compliance Built In</h2>
            <p className="text-slate-300 text-lg max-w-3xl mx-auto">
              GDPR, CAN-SPAM, and safe sending practices are baked into our workflows and tooling.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
            {[
              "Respecting privacy & consent preferences",
              "Bounce, complaint, and opt-out handling",
              "No spammy tactics — relevance and value first",
              "Legally safe data sourcing and storage practices",
            ].map((item, i) => (
              <div key={i} className="bg-slate-800/60 border border-slate-700 rounded-xl p-6 sm:p-8 flex items-start gap-4 hover:border-primary/40 transition-colors">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center">
                    <Scale className="h-6 w-6 text-emerald-400" />
                  </div>
                </div>
                <div>
                  <h3 className="text-white text-lg font-semibold">
                    {item}
                  </h3>
                  <p className="text-slate-300 mt-2 text-sm">
                    {i === 0 && "Easy opt-out links with no friction or hidden steps."}
                    {i === 1 && "Data handled with consent-first policies and clear preferences."}
                    {i === 2 && "Content is educational and customer-first, never manipulative."}
                    {i === 3 && "Copy, CTAs, and templates reviewed for regulatory compliance."}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FounderStory />

      {/* CTA Section */}
      <section className="relative px-4 py-20 sm:py-24 sm:px-6 lg:px-8 bg-gradient-to-r from-primary via-accent to-primary overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="mx-auto max-w-4xl text-center relative">
          <div className="space-y-8">
            <h2 className="text-4xl sm:text-5xl font-bold text-white text-balance">
              Ready to add an extra SDR team — without hiring?
            </h2>
            <p className="text-xl text-white/90 max-w-2xl mx-auto text-pretty">
              Deploy AI agents that research, reach out, and book qualified appointments while you sleep.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 px-8 py-4 text-lg group" onClick={openLead}>
                Start Today
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white/10 px-8 py-4 text-lg bg-transparent"
                onClick={openLead}
              >
                Book a Strategy Call
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 justify-items-start">
            <div className="space-y-4">
              <Image src="/placeholder-logo-white.png" alt="Logo" width={200} height={48} />
              <p className="text-slate-400">Building AI automations that drive pipeline and book revenue.</p>
            </div>
            <div className="space-y-4">
              <h4 className="font-semibold text-white">Navigation</h4>
              <ul className="space-y-2 text-slate-400">
                <li>
                  <a href="#services" className="hover:text-white transition-colors">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-white transition-colors">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#samples" className="hover:text-white transition-colors">
                    Samples
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-white transition-colors">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-semibold text-white">Contact</h4>
              <ul className="space-y-2 text-slate-400">
                <li>
                  <a href="https://mail.google.com/mail/?view=cm&fs=1&to=adityasawant@churnminus.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                    adityasawant@churnminus.com
                  </a>
                </li>
                <li>
                  <a href="https://www.linkedin.com/in/aditya-sawant-a95657319/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                    LinkedIn: Aditya Sawant
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 mt-12 pt-8 text-center text-slate-400">
            <p>&copy; 2025 ChurnMinus. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
