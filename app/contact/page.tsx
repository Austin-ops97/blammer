"use client"

import { useState } from 'react'
import { Calculator, CheckCircle, Clock, DollarSign, Users } from 'lucide-react'

export default function ContactPage() {
  const [projectType, setProjectType] = useState('')
  const [pageCount, setPageCount] = useState('5-10')
  const [features, setFeatures] = useState<string[]>([])
  const [timeline, setTimeline] = useState('4-6 weeks')
  const [estimatedCost, setEstimatedCost] = useState(0)

  const calculateEstimate = () => {
    let base = 0
    switch(projectType) {
      case 'brochure': base = 2500; break
      case 'ecommerce': base = 4500; break
      case 'custom': base = 6500; break
      case 'redesign': base = 3500; break
    }
    
    const pageMultiplier = pageCount === '1-5' ? 1 : pageCount === '5-10' ? 1.3 : pageCount === '10-20' ? 1.8 : 2.5
    const featuresCost = features.length * 500
    
    return Math.round((base * pageMultiplier + featuresCost) * 0.7) // 30% savings applied
  }

  const handleFeatureToggle = (feature: string) => {
    setFeatures(prev => 
      prev.includes(feature) 
        ? prev.filter(f => f !== feature)
        : [...prev, feature]
    )
  }

  const standardAgencyCost = Math.round(calculateEstimate() / 0.7)

  return (
    <main className="min-h-screen bg-sqyid-bg">
      <style jsx>{`
        @keyframes sqyid-fade-up {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes sqyid-slide-right {
          from { opacity: 0; transform: translateX(-24px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes sqyid-glow-pulse {
          0%, 100% { box-shadow: 0 0 20px var(--color-accent-glow); }
          50% { box-shadow: 0 0 40px var(--color-accent-glow), 0 0 60px var(--color-accent-glow); }
        }
        .sqyid-fade-up { animation: sqyid-fade-up 0.7s ease-out forwards; opacity: 0; }
        .sqyid-fade-up.delay-1 { animation-delay: 0.1s; }
        .sqyid-fade-up.delay-2 { animation-delay: 0.25s; }
        .sqyid-fade-up.delay-3 { animation-delay: 0.4s; }
        .sqyid-slide-right { animation: sqyid-slide-right 0.8s ease-out forwards; opacity: 0; }
        .sqyid-slide-right.delay-2 { animation-delay: 0.25s; }
        .cost-highlight { animation: sqyid-glow-pulse 2s ease-in-out infinite; }
        
        @media (prefers-reduced-motion: reduce) {
          .sqyid-fade-up, .sqyid-slide-right { animation: none; opacity: 1; transform: none; }
          .cost-highlight { animation: none; }
        }
      `}</style>

      {/* Hero Section */}
      <section className="relative h-screen bg-gradient-mesh flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg)] via-transparent to-transparent"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <div className="sqyid-fade-up">
            <h1 className="font-display text-5xl md:text-7xl font-bold text-sqyid-primary mb-6">
              Get Your Project Quote
            </h1>
          </div>
          <div className="sqyid-fade-up delay-1">
            <p className="font-body text-xl md:text-2xl text-sqyid-secondary max-w-2xl mx-auto mb-8">
              Professional websites at 30% below market rates. See exactly what you'll save with our transparent pricing calculator.
            </p>
          </div>
          <div className="sqyid-fade-up delay-2">
            <div className="inline-flex items-center gap-2 text-sqyid-accent font-body text-lg">
              <Calculator className="w-5 h-5" />
              <span>Real-time estimates • No hidden fees</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            
            {/* Quote Calculator Form */}
            <div className="sqyid-slide-right">
              <div className="bg-sqyid-surface border border-sqyid-border rounded-xl p-8">
                <h2 className="font-display text-3xl font-bold text-sqyid-primary mb-6">
                  Project Quote Calculator
                </h2>
                
                <form className="space-y-6">
                  <div>
                    <label className="block font-body text-sm font-medium text-sqyid-secondary mb-3">
                      Project Type
                    </label>
                    <select 
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="w-full bg-sqyid-surface-alt border border-sqyid-border rounded-lg px-4 py-3 text-sqyid-primary font-body focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)] transition-colors"
                    >
                      <option value="">Select project type...</option>
                      <option value="brochure">Business Brochure Site</option>
                      <option value="ecommerce">E-commerce Store</option>
                      <option value="custom">Custom Web Application</option>
                      <option value="redesign">Website Redesign</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-body text-sm font-medium text-sqyid-secondary mb-3">
                      Number of Pages
                    </label>
                    <select
                      value={pageCount}
                      onChange={(e) => setPageCount(e.target.value)}
                      className="w-full bg-sqyid-surface-alt border border-sqyid-border rounded-lg px-4 py-3 text-sqyid-primary font-body focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)] transition-colors"
                    >
                      <option value="1-5">1-5 pages</option>
                      <option value="5-10">5-10 pages</option>
                      <option value="10-20">10-20 pages</option>
                      <option value="20+">20+ pages</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-body text-sm font-medium text-sqyid-secondary mb-3">
                      Additional Features
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      {['CMS Integration', 'SEO Setup', 'Analytics', 'Contact Forms', 'Payment Processing', 'Member Portal'].map((feature) => (
                        <button
                          key={feature}
                          type="button"
                          onClick={() => handleFeatureToggle(feature)}
                          className={`p-3 rounded-lg border transition-all duration-200 font-body text-sm text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)] ${
                            features.includes(feature)
                              ? 'border-sqyid-accent bg-sqyid-accent-light text-sqyid-accent'
                              : 'border-sqyid-border bg-sqyid-surface-alt text-sqyid-secondary hover:border-sqyid-accent/50'
                          }`}
                        >
                          {feature}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block font-body text-sm font-medium text-sqyid-secondary mb-3">
                      Timeline
                    </label>
                    <select
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                      className="w-full bg-sqyid-surface-alt border border-sqyid-border rounded-lg px-4 py-3 text-sqyid-primary font-body focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)] transition-colors"
                    >
                      <option value="2-3 weeks">Rush (2-3 weeks)</option>
                      <option value="4-6 weeks">Standard (4-6 weeks)</option>
                      <option value="6-8 weeks">Extended (6-8 weeks)</option>
                    </select>
                  </div>

                  <div className="pt-6 border-t border-sqyid-border">
                    <div className="bg-sqyid-surface-alt rounded-lg p-6">
                      <div className="flex items-center justify-between mb-4">
                        <span className="font-body text-sqyid-secondary">Standard Agency Rate:</span>
                        <span className="font-display text-lg text-sqyid-secondary line-through">
                          ${standardAgencyCost.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-body text-sqyid-primary font-medium">Your SQYID Rate:</span>
                        <span className={`font-display text-2xl font-bold text-sqyid-accent ${projectType ? 'cost-highlight' : ''}`}>
                          ${calculateEstimate().toLocaleString()}
                        </span>
                      </div>
                      {projectType && (
                        <div className="mt-3 text-center">
                          <span className="inline-flex items-center gap-1 text-sqyid-accent font-body text-sm">
                            <CheckCircle className="w-4 h-4" />
                            You save ${(standardAgencyCost - calculateEstimate()).toLocaleString()}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-sqyid-cta text-sqyid-cta-text font-display font-semibold py-4 px-8 rounded-lg transition-all duration-200 hover:scale-[1.02] hover:shadow-[var(--shadow-glow)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)]"
                  >
                    Get Detailed Quote & Start Project
                  </button>
                </form>
              </div>
            </div>

            {/* Contact Info Panel */}
            <div className="sqyid-slide-right delay-2">
              <div className="bg-sqyid-surface border border-sqyid-border rounded-xl p-8">
                <h3 className="font-display text-2xl font-bold text-sqyid-primary mb-6">
                  Why Our Rates Are Lower
                </h3>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-sqyid-accent-light p-2 rounded-lg">
                      <DollarSign className="w-5 h-5 text-sqyid-accent" />
                    </div>
                    <div>
                      <h4 className="font-display font-semibold text-sqyid-primary mb-2">
                        30% Cost Savings
                      </h4>
                      <p className="font-body text-sqyid-secondary">
                        No expensive office rent, corporate overhead, or inflated profit margins. We pass the savings directly to you.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-sqyid-accent-light p-2 rounded-lg">
                      <Users className="w-5 h-5 text-sqyid-accent" />
                    </div>
                    <div>
                      <h4 className="font-display font-semibold text-sqyid-primary mb-2">
                        Small Team, Big Results
                      </h4>
                      <p className="font-body text-sqyid-secondary">
                        Lean operations mean lower costs without sacrificing quality. Every dollar goes into your website, not corporate bloat.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-sqyid-accent-light p-2 rounded-lg">
                      <Clock className="w-5 h-5 text-sqyid-accent" />
                    </div>
                    <div>
                      <h4 className="font-display font-semibold text-sqyid-primary mb-2">
                        Streamlined Process
                      </h4>
                      <p className="font-body text-sqyid-secondary">
                        Efficient workflows and proven systems let us deliver faster with fewer billable hours.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 p-6 bg-sqyid-surface-alt rounded-lg">
                  <h4 className="font-display font-semibold text-sqyid-primary mb-4">
                    Revenue Range Qualification
                  </h4>
                  <p className="font-body text-sqyid-secondary mb-4">
                    We work with businesses earning $1M-$15M annually who need professional web presence without agency premium pricing.
                  </p>
                  <div className="text-sqyid-accent font-body text-sm">
                    ✓ Small to mid-sized businesses<br/>
                    ✓ Growth-focused companies<br/>
                    ✓ Cost-conscious decision makers
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overhead Cost Breakdown */}
      <section className="py-24 px-6 bg-sqyid-surface">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16 sqyid-fade-up">
            <h2 className="font-display text-4xl font-bold text-sqyid-primary mb-6">
              Our Overhead Cost Breakdown
            </h2>
            <p className="font-body text-xl text-sqyid-secondary max-w-3xl mx-auto">
              See exactly where traditional agencies spend your money — and how we eliminate those costs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="sqyid-fade-up delay-1">
              <div className="bg-sqyid-surface-alt border border-sqyid-border rounded-xl p-6">
                <h3 className="font-display text-xl font-semibold text-sqyid-primary mb-4">
                  Traditional Agency Costs
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between font-body">
                    <span className="text-sqyid-secondary">Office Rent & Utilities</span>
                    <span className="text-sqyid-secondary">15%</span>
                  </div>
                  <div className="flex justify-between font-body">
                    <span className="text-sqyid-secondary">Account Management</span>
                    <span className="text-sqyid-secondary">20%</span>
                  </div>
                  <div className="flex justify-between font-body">
                    <span className="text-sqyid-secondary">Sales & Marketing</span>
                    <span className="text-sqyid-secondary">25%</span>
                  </div>
                  <div className="flex justify-between font-body">
                    <span className="text-sqyid-secondary">Corporate Overhead</span>
                    <span className="text-sqyid-secondary">10%</span>
                  </div>
                  <div className="border-t border-sqyid-border pt-3 flex justify-between font-display font-semibold">
                    <span className="text-sqyid-primary">Total Markup</span>
                    <span className="text-red-400">70%</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="sqyid-fade-up delay-2">
              <div className="bg-sqyid-surface-alt border border-sqyid-accent rounded-xl p-6">
                <h3 className="font-display text-xl font-semibold text-sqyid-primary mb-4">
                  SQYID's Lean Model
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between font-body">
                    <span className="text-sqyid-secondary">Remote Operations</span>
                    <span className="text-sqyid-accent">0%</span>
                  </div>
                  <div className="flex justify-between font-body">
                    <span className="text-sqyid-secondary">Direct Client Contact</span>
                    <span className="text-sqyid-accent">0%</span>
                  </div>
                  <div className="flex justify-between font-body">
                    <span className="text-sqyid-secondary">Referral-Based Growth</span>
                    <span className="text-sqyid-accent">0%</span>
                  </div>
                  <div className="flex justify-between font-body">
                    <span className="text-sqyid-secondary">Minimal Admin</span>
                    <span className="text-sqyid-accent">10%</span>
                  </div>
                  <div className="border-t border-sqyid-border pt-3 flex justify-between font-display font-semibold">
                    <span className="text-sqyid-primary">Total Markup</span>
                    <span className="text-sqyid-accent">10%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center sqyid-fade-up delay-3">
            <div className="inline-flex items-center gap-4 bg-sqyid-accent-light px-8 py-4 rounded-lg">
              <CheckCircle className="w-6 h-6 text-sqyid-accent" />
              <span className="font-display text-lg font-semibold text-sqyid-accent">
                60% overhead reduction = 30% savings for you
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="sqyid-fade-up">
              <h2 className="font-display text-4xl font-bold text-sqyid-primary mb-6">
                Ready to Start Your Project?
              </h2>
              <p className="font-body text-xl text-sqyid-secondary mb-8">
                Get a detailed project proposal with transparent pricing, timeline, and deliverables. No pressure, no hidden costs.
              </p>
              <div className="space-y-4 text-sqyid-secondary font-body">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-sqyid-accent" />
                  <span>Free consultation & project planning</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-sqyid-accent" />
                  <span>Detailed cost breakdown & timeline</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-sqyid-accent" />
                  <span>No commitment required</span>
                </div>
              </div>
            </div>
            
            <div className="sqyid-fade-up delay-1">
              <div className="bg-sqyid-surface border border-sqyid-border rounded-xl p-8">
                <h3 className="font-display text-2xl font-bold text-sqyid-primary mb-6">
                  Schedule Your Consultation
                </h3>
                <form className="space-y-4">
                  <div>
                    <input
                      type="text"
                      placeholder="Business name"
                      className="w-full bg-sqyid-surface-alt border border-sqyid-border rounded-lg px-4 py-3 text-sqyid-primary font-body placeholder:text-sqyid-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)] transition-colors"
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      placeholder="Email address"
                      className="w-full bg-sqyid-surface-alt border border-sqyid-border rounded-lg px-4 py-3 text-sqyid-primary font-body placeholder:text-sqyid-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)] transition-colors"
                    />
                  </div>
                  <div>
                    <select className="w-full bg-sqyid-surface-alt border border-sqyid-border rounded-lg px-4 py-3 text-sqyid-primary font-body focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)] transition-colors">
                      <option>Annual revenue range</option>
                      <option>$1M - $5M</option>
                      <option>$5M - $10M</option>
                      <option>$10M - $15M</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-sqyid-cta text-sqyid-cta-text font-display font-semibold py-4 px-8 rounded-lg transition-all duration-200 hover:scale-[1.02] hover:shadow-[var(--shadow-glow)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)]"
                  >
                    Book Free Consultation
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}