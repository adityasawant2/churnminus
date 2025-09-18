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
            <DialogTitle>Tell us about your newsletter needs</DialogTitle>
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
                  <Label className="mb-1 sm:mb-2 inline-block">Newsletter status</Label>
                  <Select name="status">
                    <SelectTrigger className="w-full bg-white">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">We don’t have one yet</SelectItem>
                      <SelectItem value="occasional">We send occasionally</SelectItem>
                      <SelectItem value="improve">We want to improve ours</SelectItem>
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
                      <SelectItem value="50-75">10–20 dollars</SelectItem>
                      <SelectItem value="100-200">20–30 dollars</SelectItem>
                      <SelectItem value="200+">30+ dollars</SelectItem>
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
                    <SelectItem value="content">Content Only</SelectItem>
                    <SelectItem value="design">Content + Design</SelectItem>
                    <SelectItem value="crm">Full CRM Control</SelectItem>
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
                Services
              </a>
              <a href="#pricing" className="text-muted-foreground hover:text-foreground transition-colors">
                Pricing
              </a>
              <a href="#samples" className="text-muted-foreground hover:text-foreground transition-colors">
                Samples
              </a>
              <a href="#faq" className="text-muted-foreground hover:text-foreground transition-colors">
                FAQ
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
        <div className="absolute inset-0 bg-[url('/abstract-digital-newsletter-pattern.jpg')] opacity-5"></div>
        <div className="mx-auto max-w-7xl relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="space-y-4">
                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
                  Newsletters That{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                    Retain Customers
                  </span>
                  , Not Just Promote Products
                </h1>
                <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
                  We create SaaS newsletters that educate, engage, and build trust — keeping customers loyal and
                  increasing conversions and retention by 40%.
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
                  alt="Newsletter hero visual"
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
              Why Most Email Marketing Fails (and How We're Different)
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
                  "Most SaaS startups struggle to keep users engaged after signup. Generic marketing emails get ignored, promotion-heavy blasts create fatigue, and churn rates keep rising.",
              },
              {
                title: "Our Approach",
                description:
                  "We design and manage SaaS-focused newsletters that provide educational content, product insights, and subtle promotion — a balance that makes customers stay, engage, and grow with you.",
              },
              {
                title: "The Result",
                description:
                  "Customers open and actually look forward to your emails. Build credibility, trust, and position your SaaS as an industry thought leader.",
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
            <h3 className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-slate-600">Trusted by high growth SaaS startups</h3>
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
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground text-balance">How It Works</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Our proven process for creating newsletters that customers actually want to read
            </p>
          </div>

          <div className="relative">
            {/* Connecting line for desktop */}
            <div className="hidden lg:block absolute top-16 left-1/2 transform -translate-x-1/2 w-3/4 h-0.5 bg-gradient-to-r from-primary/20 via-primary to-primary/20"></div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 relative">
              {[
                {
                  number: "01",
                  title: "Discovery & Strategy",
                  description:
                    "Aligning newsletters with your product and customer journey through deep research and strategic planning.",
                },
                {
                  number: "02",
                  title: "Content & Design",
                  description:
                    "Engaging, professional, SaaS-friendly templates + copy that educates and builds trust with your audience.",
                },
                {
                  number: "03",
                  title: "Delivery & Optimization",
                  description:
                    "Either we manage your CRM or provide ready-to-send HTML. Seamless integration with your existing tools.",
                },
                {
                  number: "04",
                  title: "Continuous Improvement",
                  description:
                    "Tracking engagement, iterating for better results, and building lasting customer relationships.",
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
                name: "💡 Content Only",
                price: "$10",
                period: "/newsletter",
                description: "Newsletter-ready content",
                features: [
                  "Newsletter-ready copy written for your SaaS audience",
                  "80% value-driven + 20% promotion formula",
                  "Consistent brand tone & positioning maintained across all issues",
                  "Industry-relevant insights, product education & customer trust-building",
                  "Delivered in Google Docs or your preferred format",
                  "Basic analysis (open rates & general performance feedback)",
                ],
              },
              {
                name: "🎨 Content + Design",
                price: "$15",
                period: "/newsletter",
                description: "Content with HTML/email design",
                features: [
                  "Everything in Content Only",
                  "Professionally designed HTML/email templates",
                  "SaaS-friendly layouts optimized for readability & engagement",
                  "Responsive design (desktop & mobile)",
                  "On-brand visuals with clean, modern style",
                ],
                popular: true,
              },
              {
                name: "⚡ Full CRM Control + Deep Analysis",
                price: "$20",
                period: "/newsletter",
                description: "Content, design, and delivery from your CRM",
                features: [
                  "Everything in Content + Design",
                  "Setup & management directly in your CRM (HubSpot, Mailchimp, Customer.io, etc.)",
                  "Email list building",
                  "Automated scheduling & audience segmentation",
                  "A/B testing for subject lines, designs & content variations",
                  "Engagement tracking (opens, clicks, retention metrics)",
                  "Deep analysis & optimization for higher retention and lower churn",
                  "Continuous improvements based on data-driven insights",
                ],
              },
            ].map((plan, index) => (
              <div
                key={index}
                className={`relative rounded-2xl border ${plan.popular ? "border-primary/60 ring-2 ring-primary/20" : "border-slate-700/80"} bg-gradient-to-b from-slate-800/70 to-slate-900/70 p-6 sm:p-8 shadow-lg hover:shadow-xl transition-all`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <Badge className="bg-primary text-primary-foreground shadow">Most Popular</Badge>
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-white mb-2 text-center">{plan.name}</h3>
                  <p className="text-slate-300 text-center mt-2">{plan.description}</p>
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

                <Button
                  className={`w-full ${plan.popular ? "bg-primary hover:bg-primary/90" : "bg-slate-700 hover:bg-slate-600"} text-white shadow-md`}
                  onClick={openLead}
                >
                  Get Started
                </Button>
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
      </section>

      {/* Newsletter Samples Section */}
      <section id="samples" className="bg-background px-4 py-20 sm:py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center space-y-6 mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground text-balance">Samples / Case Studies</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              See examples of our work across different SaaS industries and niches
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {[
              {
                title: "🤖 AI Startup",
                description: "Newsletter focused on AI trends and product education for a machine learning platform.",
              },
              {
                title: "⛓️ Blockchain Startup",
                description: "Educational content about blockchain technology and crypto market insights.",
              },
              {
                title: "💳 FinTech Startup",
                description: "Financial education and product updates for a digital banking solution.",
              },
              {
                title: "🛡️ Cybersecurity Startup",
                description: "Security best practices and threat intelligence for enterprise customers.",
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
              AI Writes Emails. We Build Relationships.
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto text-pretty">
              Why AI can't replace the human touch in newsletter creation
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
                    <h4 className="font-semibold text-red-900 mb-2">Generic Templates</h4>
                    <p className="text-red-700 text-sm">One-size-fits-all content that lacks industry context</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-3 h-3 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold text-red-900 mb-2">Surface-Level Insights</h4>
                    <p className="text-red-700 text-sm">Basic information without deep customer understanding</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-3 h-3 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold text-red-900 mb-2">No Brand Voice</h4>
                    <p className="text-red-700 text-sm">Robotic tone that doesn't match your company's personality</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-3 h-3 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold text-red-900 mb-2">Limited Strategy</h4>
                    <p className="text-red-700 text-sm">Focuses on content creation without customer journey mapping</p>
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
                    <p className="text-green-700 text-sm">Through research & strategy, we understand your SaaS customers better than AI can</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-3 h-3 bg-green-600 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold text-green-900 mb-2">Trust Building</h4>
                    <p className="text-green-700 text-sm">AI generates text; we create genuine connection and loyalty</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-3 h-3 bg-green-600 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold text-green-900 mb-2">Industry Insight</h4>
                    <p className="text-green-700 text-sm">We bring SaaS trend knowledge, psychology, and positioning</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-3 h-3 bg-green-600 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold text-green-900 mb-2">Brand Alignment</h4>
                    <p className="text-green-700 text-sm">Every newsletter matches your brand's voice and values</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg group" onClick={openLead}>
              Experience the Difference
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="relative overflow-hidden bg-white px-4 py-20 sm:py-24 sm:px-6 lg:px-8">
        {/* Solid side panels with subtle icon columns on wide screens */}
        <div aria-hidden className="pointer-events-none hidden xl:block absolute inset-y-0 left-0 w-44 border-r border-slate-300">
          <div className="absolute inset-0 bg-gradient-to-br from-background via-muted/30 to-accent/10"></div>
          <div className="absolute inset-0 bg-[url('/abstract-digital-newsletter-pattern.jpg')] opacity-10"></div>
        </div>
        <div aria-hidden className="pointer-events-none hidden xl:block absolute inset-y-0 right-0 w-44 border-l border-slate-300">
          <div className="absolute inset-0 bg-gradient-to-br from-background via-muted/30 to-accent/10"></div>
          <div className="absolute inset-0 bg-[url('/abstract-digital-newsletter-pattern.jpg')] opacity-10"></div>
        </div>
        <div className="mx-auto max-w-4xl relative">
          <div className="text-center space-y-6 mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-black text-balance">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-6 sm:space-y-8">
            {[
              {
                question: "Why do SaaS companies need newsletters if they already do email marketing?",
                answer:
                  "Because newsletters build trust with value, not just promotions. Traditional email marketing focuses on selling, while our newsletters focus on educating and building relationships that reduce churn.",
              },
              {
                question: "What does the 80% value, 20% promotion principle mean?",
                answer:
                  "80% education + insights, 20% promotions = customer trust. We prioritize teaching your customers something valuable in every newsletter, with subtle product mentions that feel natural and helpful.",
              },
              {
                question: "Can you integrate with our existing CRM/email platform?",
                answer:
                  "Yes, we work with HubSpot, Mailchimp, Customer.io, ConvertKit, and more. We can either manage everything for you or provide ready-to-send content for your team.",
              },
              {
                question: "How do you ensure newsletters align with our brand voice?",
                answer:
                  "We research your audience and match your tone through a comprehensive discovery process. We study your existing content, interview key team members, and create style guidelines.",
              },
              {
                question: "How do you measure newsletter success?",
                answer:
                  "By tracking opens, clicks, engagement, and most importantly - customer retention and churn reduction. We provide detailed analytics and insights on what's working.",
              },
              {
                question: "How often should newsletters go out?",
                answer:
                  "Weekly or bi-weekly works best for SaaS companies. This frequency keeps you top-of-mind without overwhelming subscribers, and allows for consistent value delivery.",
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
            <h2 className="text-3xl sm:text-4xl font-bold text-white">We Follow Legal Practices</h2>
            <p className="text-slate-300 text-lg max-w-3xl mx-auto">
              We strictly comply with CAN-SPAM, GDPR, and email best practices to protect your business reputation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
            {[
              "Clear unsubscribe options in every email",
              "Respecting customer privacy & consent",
              "No spammy tactics, only value-first communication",
              "Legally safe content and design practices",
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
              Ready to turn your SaaS newsletters into a retention machine?
            </h2>
            <p className="text-xl text-white/90 max-w-2xl mx-auto text-pretty">
              Join the SaaS companies that have reduced churn and increased customer engagement with our value-first
              newsletter approach.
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
              <p className="text-slate-400">Creating newsletters that retain customers, not just promote products.</p>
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
