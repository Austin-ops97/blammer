import { Calculator, TrendingDown, Shield, Zap } from 'lucide-react'

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-sqyid-bg text-sqyid-primary">
      <style jsx>{`
        @keyframes sqyid-fade-up {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes sqyid-counter {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        .sqyid-fade-up { 
          animation: sqyid-fade-up 0.7s ease-out forwards; 
          opacity: 0; 
        }
        .sqyid-fade-up.delay-1 { animation-delay: 0.1s; }
        .sqyid-fade-up.delay-2 { animation-delay: 0.25s; }
        .sqyid-fade-up.delay-3 { animation-delay: 0.4s; }
        .sqyid-fade-up.delay-4 { animation-delay: 0.55s; }
        
        .cost-card {
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .cost-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-elevated);
        }
        
        @media (prefers-reduced-motion: no-preference) {
          .counter-animate {
            animation: sqyid-counter 2s ease-out forwards;
          }
        }
      `}</style>

      {/* Hero Section - Full Bleed */}
      <section className="relative min-h-screen flex items-end" style={{ background: 'var(--gradient-mesh)' }}>
        <div className="absolute inset-0 bg-gradient-to-t from-sqyid-bg/90 via-sqyid-bg/20 to-transparent"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-32 w-full">
          <div className="max-w-2xl">
            <h1 className="font-display text-5xl md:text-7xl font-bold leading-tight mb-6 sqyid-fade-up">
              Quality Without 
              <span className="block text-sqyid-accent">Premium Overhead</span>
            </h1>
            <p className="text-xl text-sqyid-secondary mb-8 leading-relaxed sqyid-fade-up delay-1">
              We deliver professional-grade websites to businesses with $1M-$15M revenue 
              at rates larger agencies can't match through streamlined operations and 
              transparent pricing.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 sqyid-fade-up delay-2">
              <button 
                className="bg-sqyid-cta text-sqyid-cta-text px-8 py-4 rounded-lg font-semibold hover:shadow-[0_0_24px_var(--color-accent-glow)] transition-shadow duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sqyid-accent focus-visible:ring-offset-2 focus-visible:ring-offset-sqyid-bg"
              >
                See Our Pricing
              </button>
              <button 
                className="border border-sqyid-border text-sqyid-primary px-8 py-4 rounded-lg font-semibold hover:border-sqyid-accent transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sqyid-accent focus-visible:ring-offset-2 focus-visible:ring-offset-sqyid-bg"
              >
                View Portfolio
              </button>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="w-6 h-10 border-2 border-sqyid-accent rounded-full flex justify-center">
            <div className="w-1 h-3 bg-sqyid-accent rounded-full mt-2 animate-bounce"></div>
          </div>
        </div>
      </section>

      {/* Values Grid - Magazine Style */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 sqyid-fade-up">
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              The Overhead Breakdown
            </h2>
            <p className="text-xl text-sqyid-secondary max-w-3xl mx-auto">
              Traditional agencies carry costs that inflate every project. 
              We've eliminated the fat without cutting quality.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Traditional Agency Cost */}
            <div className="cost-card rounded-xl p-8 sqyid-fade-up">
              <div className="w-12 h-12 bg-red-500/10 rounded-lg flex items-center justify-center mb-6">
                <TrendingDown className="w-6 h-6 text-red-400" />
              </div>
              <h3 className="font-display text-2xl font-bold mb-4">Traditional Agency</h3>
              <div className="text-3xl font-bold text-red-400 mb-2 counter-animate">$15,000</div>
              <p className="text-sqyid-secondary text-sm mb-4">Average project cost</p>
              <ul className="text-sm text-sqyid-secondary space-y-2">
                <li>• Downtown office rent</li>
                <li>• Account management layers</li>
                <li>• Sales commissions</li>
                <li>• Marketing overhead</li>
              </ul>
            </div>

            {/* SQYID Cost */}
            <div className="cost-card rounded-xl p-8 sqyid-fade-up delay-1">
              <div className="w-12 h-12 bg-sqyid-accent/10 rounded-lg flex items-center justify-center mb-6">
                <Calculator className="w-6 h-6 text-sqyid-accent" />
              </div>
              <h3 className="font-display text-2xl font-bold mb-4">SQYID Model</h3>
              <div className="text-3xl font-bold text-sqyid-accent mb-2 counter-animate">$8,500</div>
              <p className="text-sqyid-secondary text-sm mb-4">Same scope, less overhead</p>
              <ul className="text-sm text-sqyid-secondary space-y-2">
                <li>• Remote-first operations</li>
                <li>• Direct client contact</li>
                <li>• Streamlined processes</li>
                <li>• Minimal markup</li>
              </ul>
            </div>

            {/* Quality Assurance */}
            <div className="cost-card rounded-xl p-8 sqyid-fade-up delay-2">
              <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center mb-6">
                <Shield className="w-6 h-6 text-green-400" />
              </div>
              <h3 className="font-display text-2xl font-bold mb-4">Quality Promise</h3>
              <div className="text-3xl font-bold text-green-400 mb-2 counter-animate">100%</div>
              <p className="text-sqyid-secondary text-sm mb-4">Same professional standards</p>
              <ul className="text-sm text-sqyid-secondary space-y-2">
                <li>• Code review process</li>
                <li>• Performance optimization</li>
                <li>• Cross-browser testing</li>
                <li>• SEO implementation</li>
              </ul>
            </div>

            {/* Your Savings */}
            <div className="cost-card rounded-xl p-8 sqyid-fade-up delay-3 border-sqyid-accent">
              <div className="w-12 h-12 bg-sqyid-accent/20 rounded-lg flex items-center justify-center mb-6">
                <Zap className="w-6 h-6 text-sqyid-accent" />
              </div>
              <h3 className="font-display text-2xl font-bold mb-4">Your Savings</h3>
              <div className="text-3xl font-bold text-sqyid-accent mb-2 counter-animate">43%</div>
              <p className="text-sqyid-secondary text-sm mb-4">Average cost reduction</p>
              <ul className="text-sm text-sqyid-secondary space-y-2">
                <li>• Reinvest in your business</li>
                <li>• More budget for marketing</li>
                <li>• Faster project turnaround</li>
                <li>• Direct communication</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Transparency Section */}
      <section className="py-24 px-6 bg-sqyid-surface">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="sqyid-fade-up">
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-8">
                Radical Transparency
              </h2>
              <p className="text-xl text-sqyid-secondary mb-8 leading-relaxed">
                Most agencies hide their markup in vague "strategy" and "consultation" fees. 
                We believe you deserve to know exactly what you're paying for.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-sqyid-accent/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-2 h-2 bg-sqyid-accent rounded-full"></div>
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold mb-2">No Hidden Fees</h3>
                    <p className="text-sqyid-secondary">Every line item is clearly explained. No surprise charges or scope creep.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-sqyid-accent/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-2 h-2 bg-sqyid-accent rounded-full"></div>
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold mb-2">Fixed Pricing</h3>
                    <p className="text-sqyid-secondary">Project scopes are locked in upfront. No hourly billing uncertainty.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-sqyid-accent/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-2 h-2 bg-sqyid-accent rounded-full"></div>
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold mb-2">Direct Access</h3>
                    <p className="text-sqyid-secondary">Communicate directly with the team building your site. No account manager middleman.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="sqyid-fade-up delay-1">
              <div className="bg-sqyid-bg rounded-2xl p-8 border border-sqyid-border">
                <h3 className="font-display text-2xl font-bold mb-6">Cost Comparison</h3>
                
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sqyid-secondary">Large Agency</span>
                      <span className="text-xl font-bold">$12,000 - $25,000</span>
                    </div>
                    <div className="w-full bg-sqyid-border rounded-full h-2">
                      <div className="bg-red-500 h-2 rounded-full" style={{ width: '100%' }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sqyid-secondary">Mid-Size Agency</span>
                      <span className="text-xl font-bold">$8,000 - $18,000</span>
                    </div>
                    <div className="w-full bg-sqyid-border rounded-full h-2">
                      <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '75%' }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sqyid-accent font-semibold">SQYID</span>
                      <span className="text-xl font-bold text-sqyid-accent">$4,500 - $12,000</span>
                    </div>
                    <div className="w-full bg-sqyid-border rounded-full h-2">
                      <div className="bg-sqyid-accent h-2 rounded-full" style={{ width: '45%' }}></div>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-sqyid-secondary mt-6">
                  *Based on comparable scope for $5M revenue businesses
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Split CTA */}
      <section className="py-24 px-6 bg-sqyid-surface-alt">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="sqyid-fade-up">
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
                Ready to Cut Your
                <span className="block text-sqyid-accent">Website Costs?</span>
              </h2>
              <p className="text-xl text-sqyid-secondary mb-8 leading-relaxed">
                Get a transparent quote with no hidden fees. See exactly how much you'll save 
                compared to traditional agencies.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-sqyid-accent rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-sqyid-cta-text rounded-full"></div>
                  </div>
                  <span className="text-sqyid-secondary">Fixed pricing, no hourly billing</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-sqyid-accent rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-sqyid-cta-text rounded-full"></div>
                  </div>
                  <span className="text-sqyid-secondary">Serving businesses with $1M-$15M revenue</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-sqyid-accent rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-sqyid-cta-text rounded-full"></div>
                  </div>
                  <span className="text-sqyid-secondary">Professional quality, streamlined process</span>
                </div>
              </div>
            </div>

            <div className="sqyid-fade-up delay-1">
              <form className="bg-sqyid-bg rounded-2xl p-8 border border-sqyid-border space-y-6">
                <div>
                  <label htmlFor="company" className="block text-sm font-semibold text-sqyid-primary mb-2">
                    Company Name
                  </label>
                  <input 
                    type="text" 
                    id="company"
                    className="w-full px-4 py-3 bg-sqyid-surface border border-sqyid-border rounded-lg text-sqyid-primary placeholder-sqyid-secondary focus:border-sqyid-accent focus:outline-none focus:ring-2 focus:ring-sqyid-accent/20 transition-colors"
                    placeholder="Your company name"
                  />
                </div>

                <div>
                  <label htmlFor="revenue" className="block text-sm font-semibold text-sqyid-primary mb-2">
                    Annual Revenue Range
                  </label>
                  <select 
                    id="revenue"
                    className="w-full px-4 py-3 bg-sqyid-surface border border-sqyid-border rounded-lg text-sqyid-primary focus:border-sqyid-accent focus:outline-none focus:ring-2 focus:ring-sqyid-accent/20 transition-colors"
                  >
                    <option value="">Select range</option>
                    <option value="1-3M">$1M - $3M</option>
                    <option value="3-7M">$3M - $7M</option>
                    <option value="7-15M">$7M - $15M</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="project" className="block text-sm font-semibold text-sqyid-primary mb-2">
                    Project Type
                  </label>
                  <select 
                    id="project"
                    className="w-full px-4 py-3 bg-sqyid-surface border border-sqyid-border rounded-lg text-sqyid-primary focus:border-sqyid-accent focus:outline-none focus:ring-2 focus:ring-sqyid-accent/20 transition-colors"
                  >
                    <option value="">Select project type</option>
                    <option value="new">New website</option>
                    <option value="redesign">Redesign existing site</option>
                    <option value="ecommerce">E-commerce site</option>
                  </select>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-sqyid-cta text-sqyid-cta-text px-8 py-4 rounded-lg font-semibold hover:shadow-[0_0_24px_var(--color-accent-glow)] transition-shadow duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sqyid-accent focus-visible:ring-offset-2 focus-visible:ring-offset-sqyid-bg"
                >
                  Get Your Transparent Quote
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}