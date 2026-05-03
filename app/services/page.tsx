import { ProcessTimeline } from '@/components/sqyid-system'
import { Calculator, Target, Zap, BarChart3, Code, Palette, Rocket, DollarSign, TrendingUp, Users, Clock, CheckCircle } from 'lucide-react'
import Image from 'next/image'

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-sqyid-bg">
      <style jsx>{`
        @keyframes sqyid-fade-up {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes sqyid-slide-in {
          from { opacity: 0; transform: translateX(-24px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes sqyid-counter {
          from { transform: scale(1.1); opacity: 0; }
          to   { transform: scale(1); opacity: 1; }
        }
        @keyframes sqyid-glow-pulse {
          0%, 100% { box-shadow: 0 0 20px var(--color-accent-glow); }
          50% { box-shadow: 0 0 40px var(--color-accent-glow), 0 0 80px var(--color-accent-glow); }
        }
        .sqyid-fade-up { 
          animation: sqyid-fade-up 0.7s ease-out forwards; 
          opacity: 0; 
        }
        .sqyid-fade-up.delay-1 { animation-delay: 0.1s; }
        .sqyid-fade-up.delay-2 { animation-delay: 0.25s; }
        .sqyid-fade-up.delay-3 { animation-delay: 0.4s; }
        .sqyid-fade-up.delay-4 { animation-delay: 0.55s; }
        .sqyid-slide-in {
          animation: sqyid-slide-in 0.8s ease-out forwards;
          opacity: 0;
        }
        .sqyid-counter {
          animation: sqyid-counter 0.6s ease-out forwards;
          opacity: 0;
        }
        .overhead-calculator {
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          padding: var(--space-lg);
        }
        .cost-bar {
          height: 8px;
          border-radius: var(--radius-full);
          background: var(--gradient-mesh);
          transition: width 0.6s ease-out;
        }
        .service-card {
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          overflow: hidden;
          transition: transform var(--transition-base), box-shadow var(--transition-base);
        }
        .service-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-elevated);
        }
        .service-card:hover .service-image {
          transform: scale(1.04);
        }
        .service-image {
          transition: transform var(--transition-base);
        }
        .metric-card {
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-md);
          padding: var(--space-lg);
          text-align: center;
          transition: transform var(--transition-fast);
        }
        .metric-card:hover {
          transform: translateY(-2px);
        }
        .quote-calculator {
          background: var(--color-surface-alt);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          padding: var(--space-xl);
        }
        .calculator-input {
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-md);
          padding: var(--space-sm) var(--space-md);
          color: var(--color-primary);
          transition: border-color var(--transition-fast);
        }
        .calculator-input:focus {
          outline: none;
          border-color: var(--color-accent);
          box-shadow: 0 0 0 3px var(--color-accent-light);
        }
        .pricing-table {
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          overflow: hidden;
        }
        .pricing-tier {
          background: var(--color-surface);
          padding: var(--space-xl);
          border-right: 1px solid var(--color-border);
        }
        .pricing-tier:last-child {
          border-right: none;
        }
        .pricing-tier.featured {
          background: var(--color-surface-alt);
          position: relative;
        }
        .pricing-tier.featured::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 3px;
          background: var(--color-accent);
        }
        @media (prefers-reduced-motion: no-preference) {
          .glow-cta {
            animation: sqyid-glow-pulse 3s ease-in-out infinite;
          }
        }
      `}</style>

      {/* Hero Section - Full Bleed */}
      <section className="relative min-h-[80vh] flex items-end" style={{ background: "var(--gradient-mesh)" }}>
        <div className="absolute inset-0 bg-gradient-to-t from-sqyid-bg via-transparent to-transparent"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-24">
          <div className="max-w-2xl">
            <div className="sqyid-fade-up">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-sqyid-border bg-sqyid-surface/80 backdrop-blur-sm mb-6">
                <Target className="w-4 h-4 text-sqyid-accent" />
                <span className="text-sm font-body text-sqyid-secondary">Serving $1M-$15M Revenue Businesses</span>
              </div>
            </div>
            <h1 className="sqyid-fade-up delay-1 text-6xl md:text-7xl font-display font-bold text-sqyid-primary leading-tight mb-6">
              Professional Websites. Practical Pricing.
            </h1>
            <p className="sqyid-fade-up delay-2 text-xl font-body text-sqyid-secondary mb-8 leading-relaxed">
              Get the same quality websites that cost $25K+ elsewhere, delivered for less through our streamlined operations and minimal overhead model.
            </p>
            <div className="sqyid-fade-up delay-3">
              <button className="glow-cta inline-flex items-center gap-3 px-8 py-4 bg-sqyid-cta text-sqyid-cta-text font-body font-semibold rounded-lg transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sqyid-accent focus-visible:ring-offset-2 focus-visible:ring-offset-sqyid-bg">
                <Calculator className="w-5 h-5" />
                Get Your Quote
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Service Detail Cards */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="sqyid-fade-up mb-16">
            <h2 className="text-4xl font-display font-bold text-sqyid-primary mb-6">
              Complete Web Solutions
            </h2>
            <p className="text-lg font-body text-sqyid-secondary max-w-2xl">
              Every service designed to maximize your ROI while minimizing overhead costs. No bloated packages or unnecessary add-ons.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <div className="sqyid-fade-up delay-1 service-card">
              <div className="aspect-[16/10] overflow-hidden">
                <div className="service-image h-full bg-gradient-to-br from-sqyid-accent/20 to-sqyid-surface flex items-center justify-center">
                  <Code className="w-16 h-16 text-sqyid-accent" />
                </div>
              </div>
              <div className="p-8 ml-4">
                <h3 className="text-2xl font-display font-bold text-sqyid-primary mb-4">
                  Custom Website Development
                </h3>
                <p className="font-body text-sqyid-secondary mb-6 leading-relaxed">
                  Responsive, fast-loading websites built with modern frameworks. Each site optimized for your specific business goals and target revenue range, with conversion tracking and performance monitoring built in.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-3 font-body text-sqyid-secondary">
                    <CheckCircle className="w-4 h-4 text-sqyid-accent flex-shrink-0" />
                    Mobile-first responsive design
                  </li>
                  <li className="flex items-center gap-3 font-body text-sqyid-secondary">
                    <CheckCircle className="w-4 h-4 text-sqyid-accent flex-shrink-0" />
                    Performance optimization & SEO
                  </li>
                  <li className="flex items-center gap-3 font-body text-sqyid-secondary">
                    <CheckCircle className="w-4 h-4 text-sqyid-accent flex-shrink-0" />
                    Revenue-focused conversion paths
                  </li>
                </ul>
              </div>
            </div>

            <div className="sqyid-fade-up delay-2 service-card">
              <div className="aspect-[16/10] overflow-hidden">
                <div className="service-image h-full bg-gradient-to-br from-sqyid-accent/20 to-sqyid-surface flex items-center justify-center">
                  <Palette className="w-16 h-16 text-sqyid-accent" />
                </div>
              </div>
              <div className="p-8 ml-4">
                <h3 className="text-2xl font-display font-bold text-sqyid-primary mb-4">
                  Brand-Aligned Design
                </h3>
                <p className="font-body text-sqyid-secondary mb-6 leading-relaxed">
                  Visual identity that reflects your business maturity and target market. Professional design systems that scale with your growth without the premium agency markup.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-3 font-body text-sqyid-secondary">
                    <CheckCircle className="w-4 h-4 text-sqyid-accent flex-shrink-0" />
                    Custom design systems
                  </li>
                  <li className="flex items-center gap-3 font-body text-sqyid-secondary">
                    <CheckCircle className="w-4 h-4 text-sqyid-accent flex-shrink-0" />
                    User experience optimization
                  </li>
                  <li className="flex items-center gap-3 font-body text-sqyid-secondary">
                    <CheckCircle className="w-4 h-4 text-sqyid-accent flex-shrink-0" />
                    Industry-specific best practices
                  </li>
                </ul>
              </div>
            </div>

            <div className="sqyid-fade-up delay-3 service-card">
              <div className="aspect-[16/10] overflow-hidden">
                <div className="service-image h-full bg-gradient-to-br from-sqyid-accent/20 to-sqyid-surface flex items-center justify-center">
                  <Rocket className="w-16 h-16 text-sqyid-accent" />
                </div>
              </div>
              <div className="p-8 ml-4">
                <h3 className="text-2xl font-display font-bold text-sqyid-primary mb-4">
                  Launch & Optimization
                </h3>
                <p className="font-body text-sqyid-secondary mb-6 leading-relaxed">
                  Smooth deployment with ongoing performance monitoring. We track the metrics that matter to your revenue range and provide actionable insights for continuous improvement.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-3 font-body text-sqyid-secondary">
                    <CheckCircle className="w-4 h-4 text-sqyid-accent flex-shrink-0" />
                    Performance monitoring setup
                  </li>
                  <li className="flex items-center gap-3 font-body text-sqyid-secondary">
                    <CheckCircle className="w-4 h-4 text-sqyid-accent flex-shrink-0" />
                    Conversion rate optimization
                  </li>
                  <li className="flex items-center gap-3 font-body text-sqyid-secondary">
                    <CheckCircle className="w-4 h-4 text-sqyid-accent flex-shrink-0" />
                    Ongoing support & updates
                  </li>
                </ul>
              </div>
            </div>

            <div className="sqyid-fade-up delay-4 service-card">
              <div className="aspect-[16/10] overflow-hidden">
                <div className="service-image h-full bg-gradient-to-br from-sqyid-accent/20 to-sqyid-surface flex items-center justify-center">
                  <BarChart3 className="w-16 h-16 text-sqyid-accent" />
                </div>
              </div>
              <div className="p-8 ml-4">
                <h3 className="text-2xl font-display font-bold text-sqyid-primary mb-4">
                  Analytics & Reporting
                </h3>
                <p className="font-body text-sqyid-secondary mb-6 leading-relaxed">
                  Revenue-focused analytics setup with clear reporting on website performance. Track visitor behavior, conversion paths, and ROI metrics tailored to your business size and goals.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-3 font-body text-sqyid-secondary">
                    <CheckCircle className="w-4 h-4 text-sqyid-accent flex-shrink-0" />
                    Custom analytics dashboard
                  </li>
                  <li className="flex items-center gap-3 font-body text-sqyid-secondary">
                    <CheckCircle className="w-4 h-4 text-sqyid-accent flex-shrink-0" />
                    Revenue attribution tracking
                  </li>
                  <li className="flex items-center gap-3 font-body text-sqyid-secondary">
                    <CheckCircle className="w-4 h-4 text-sqyid-accent flex-shrink-0" />
                    Monthly performance reports
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overhead Cost Breakdown */}
      <section className="py-24 px-6 bg-sqyid-surface-alt">
        <div className="max-w-6xl mx-auto">
          <div className="sqyid-fade-up mb-16 text-center">
            <h2 className="text-4xl font-display font-bold text-sqyid-primary mb-6">
              Why Our Pricing Works
            </h2>
            <p className="text-lg font-body text-sqyid-secondary max-w-2xl mx-auto">
              Traditional agencies have massive overhead costs that get passed to you. Our streamlined model cuts those costs while maintaining quality.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="sqyid-slide-in">
              <h3 className="text-2xl font-display font-bold text-sqyid-primary mb-8">
                Traditional Agency vs. SQYID
              </h3>
              
              <div className="space-y-8">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-body text-sqyid-secondary">Overhead Costs</span>
                    <span className="font-body font-semibold text-sqyid-primary">60% vs 15%</span>
                  </div>
                  <div className="h-2 bg-sqyid-border rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-red-500 to-sqyid-accent rounded-full" style={{ width: '60%' }}></div>
                  </div>
                  <p className="text-sm font-body text-sqyid-secondary mt-2">
                    Large office spaces, account managers, sales teams
                  </p>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-body text-sqyid-secondary">Project Delivery Time</span>
                    <span className="font-body font-semibold text-sqyid-primary">12-16 weeks vs 4-6 weeks</span>
                  </div>
                  <div className="h-2 bg-sqyid-border rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-red-500 to-sqyid-accent rounded-full" style={{ width: '40%' }}></div>
                  </div>
                  <p className="text-sm font-body text-sqyid-secondary mt-2">
                    Multiple approval layers vs direct developer access
                  </p>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-body text-sqyid-secondary">Your Cost Savings</span>
                    <span className="font-body font-semibold text-sqyid-accent">Up to 70% Less</span>
                  </div>
                  <div className="h-2 bg-sqyid-border rounded-full overflow-hidden">
                    <div className="cost-bar bg-sqyid-accent rounded-full" style={{ width: '70%' }}></div>
                  </div>
                  <p className="text-sm font-body text-sqyid-secondary mt-2">
                    Same quality, fraction of the cost
                  </p>
                </div>
              </div>
            </div>

            <div className="overhead-calculator sqyid-fade-up delay-2">
              <h4 className="text-xl font-display font-bold text-sqyid-primary mb-6">
                Calculate Your Savings
              </h4>
              
              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-body text-sqyid-secondary mb-2">
                    Annual Revenue Range
                  </label>
                  <select className="calculator-input w-full">
                    <option>$1M - $3M</option>
                    <option>$3M - $7M</option>
                    <option>$7M - $15M</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-body text-sqyid-secondary mb-2">
                    Website Complexity
                  </label>
                  <select className="calculator-input w-full">
                    <option>Standard Business Site</option>
                    <option>E-commerce Platform</option>
                    <option>Custom Web Application</option>
                  </select>
                </div>
              </div>

              <div className="bg-sqyid-surface rounded-lg p-6 mb-6">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-display font-bold text-red-400 sqyid-counter">$28,500</div>
                    <div className="text-sm font-body text-sqyid-secondary">Traditional Agency</div>
                  </div>
                  <div>
                    <div className="text-2xl font-display font-bold text-sqyid-accent sqyid-counter delay-1">$8,900</div>
                    <div className="text-sm font-body text-sqyid-secondary">SQYID Price</div>
                  </div>
                </div>
                <div className="text-center mt-4 pt-4 border-t border-sqyid-border">
                  <div className="text-lg font-display font-bold text-sqyid-primary">
                    You Save: <span className="text-sqyid-accent">$19,600</span>
                  </div>
                </div>
              </div>

              <button className="w-full bg-sqyid-cta text-sqyid-cta-text font-body font-semibold py-3 rounded-lg hover:scale-105 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sqyid-accent focus-visible:ring-offset-2 focus-visible:ring-offset-sqyid-surface-alt">
                Get Detailed Quote
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Comparison Table */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="sqyid-fade-up mb-16 text-center">
            <h2 className="text-4xl font-display font-bold text-sqyid-primary mb-6">
              Transparent Pricing Tiers
            </h2>
            <p className="text-lg font-body text-sqyid-secondary max-w-2xl mx-auto">
              No hidden fees, no surprise costs. Choose the package that fits your revenue range and growth goals.
            </p>
          </div>

          <div className="pricing-table grid lg:grid-cols-3">
            <div className="pricing-tier sqyid-fade-up delay-1">
              <div className="mb-6">
                <h3 className="text-xl font-display font-bold text-sqyid-primary mb-2">Starter</h3>
                <p className="text-sm font-body text-sqyid-secondary mb-4">Perfect for $1M-$3M revenue businesses</p>
                <div className="text-3xl font-display font-bold text-sqyid-primary">
                  $4,900
                  <span className="text-lg font-body text-sqyid-secondary"> total</span>
                </div>
                <div className="text-sm font-body text-red-400 line-through">Agency price: $15,000</div>
              </div>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 font-body text-sqyid-secondary">
                  <CheckCircle className="w-4 h-4 text-sqyid-accent flex-shrink-0" />
                  5-page responsive website
                </li>
                <li className="flex items-center gap-3 font-body text-sqyid-secondary">
                  <CheckCircle className="w-4 h-4 text-sqyid-accent flex-shrink-0" />
                  Mobile optimization
                </li>
                <li className="flex items-center gap-3 font-body text-sqyid-secondary">
                  <CheckCircle className="w-4 h-4 text-sqyid-accent flex-shrink-0" />
                  Basic SEO setup
                </li>
                <li className="flex items-center gap-3 font-body text-sqyid-secondary">
                  <CheckCircle className="w-4 h-4 text-sqyid-accent flex-shrink-0" />
                  Contact forms & analytics
                </li>
              </ul>
            </div>

            <div className="pricing-tier featured sqyid-fade-up delay-2">
              <div className="mb-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-sqyid-accent text-sqyid-cta-text text-xs font-body font-semibold rounded-full mb-4">
                  Most Popular
                </div>
                <h3 className="text-xl font-display font-bold text-sqyid-primary mb-2">Growth</h3>
                <p className="text-sm font-body text-sqyid-secondary mb-4">Ideal for $3M-$7M revenue businesses</p>
                <div className="text-3xl font-display font-bold text-sqyid-primary">
                  $8,900
                  <span className="text-lg font-body text-sqyid-secondary"> total</span>
                </div>
                <div className="text-sm font-body text-red-400 line-through">Agency price: $28,500</div>
              </div>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 font-body text-sqyid-secondary">
                  <CheckCircle className="w-4 h-4 text-sqyid-accent flex-shrink-0" />
                  10-page custom website
                </li>
                <li className="flex items-center gap-3 font-body text-sqyid-secondary">
                  <CheckCircle className="w-4 h-4 text-sqyid-accent flex-shrink-0" />
                  Advanced SEO optimization
                </li>
                <li className="flex items-center gap-3 font-body text-sqyid-secondary">
                  <CheckCircle className="w-4 h-4 text-sqyid-accent flex-shrink-0" />
                  E-commerce capability
                </li>
                <li className="flex items-center gap-3 font-body text-sqyid-secondary">
                  <CheckCircle className="w-4 h-4 text-sqyid-accent flex-shrink-0" />
                  Performance monitoring
                </li>
                <li className="flex items-center gap-3 font-body text-sqyid-secondary">
                  <CheckCircle className="w-4 h-4 text-sqyid-accent flex-shrink-0" />
                  6 months support included
                </li>
              </ul>
            </div>

            <div className="pricing-tier sqyid-fade-up delay-3">
              <div className="mb-6">
                <h3 className="text-xl font-display font-bold text-sqyid-primary mb-2">Enterprise</h3>
                <p className="text-sm font-body text-sqyid-secondary mb-4">Built for $7M-$15M revenue businesses</p>
                <div className="text-3xl font-display font-bold text-sqyid-primary">
                  $14,900
                  <span className="text-lg font-body text-sqyid-secondary"> total</span>
                </div>
                <div className="text-sm font-body text-red-400 line-through">Agency price: $45,000</div>
              </div>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 font-body text-sqyid-secondary">
                  <CheckCircle className="w-4 h-4 text-sqyid-accent flex-shrink-0" />
                  Custom web application
                </li>
                <li className="flex items-center gap-3 font-body text-sqyid-secondary">
                  <CheckCircle className="w-4 h-4 text-sqyid-accent flex-shrink-0" />
                  Database integration
                </li>
                <li className="flex items-center gap-3 font-body text-sqyid-secondary">
                  <CheckCircle className="w-4 h-4 text-sqyid-accent flex-shrink-0" />
                  Advanced analytics setup
                </li>
                <li className="flex items-center gap-3 font-body text-sqyid-secondary">
                  <CheckCircle className="w-4 h-4 text-sqyid-accent flex-shrink-0" />
                  Priority support & updates
                </li>
                <li className="flex items-center gap-3 font-body text-sqyid-secondary">
                  <CheckCircle className="w-4 h-4 text-sqyid-accent flex-shrink-0" />
                  12 months support included
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="py-24 px-6 bg-sqyid-surface-alt">
        <div className="max-w-4xl mx-auto">
          <div className="sqyid-fade-up mb-16 text-center">
            <h2 className="text-4xl font-display font-bold text-sqyid-primary mb-6">
              Streamlined Process
            </h2>
            <p className="text-lg font-body text-sqyid-secondary max-w-2xl mx-auto">
              No lengthy approval chains or endless revisions. Our efficient process gets you results faster.
            </p>
          </div>

          <ProcessTimeline 
            steps={[
              {
                title: "Revenue Assessment",
                description: "We analyze your business size, target market, and growth goals to create a website strategy that fits your revenue range and customer expectations.",
                duration: "Week 1"
              },
              {
                title: "Design & Development", 
                description: "Rapid prototyping and development using proven frameworks. No design-by-committee delays—just focused execution on what drives results for your business size.",
                duration: "Weeks 2-4"
              },
              {
                title: "Testing & Optimization",
                description: "Performance testing, mobile optimization, and conversion path analysis. We ensure your site performs at the level your customers expect from a business your size.",
                duration: "Week 5"
              },
              {
                title: "Launch & Monitoring",
                description: "Smooth deployment with analytics setup and performance monitoring. You get real data on how your investment is performing from day one.",
                duration: "Week 6"
              }
            ]}
          />
        </div>
      </section>

      {/* Performance Metrics Display */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="sqyid-fade-up mb-16 text-center">
            <h2 className="text-4xl font-display font-bold text-sqyid-primary mb-6">
              Results That Matter
            </h2>
            <p className="text-lg font-body text-sqyid-secondary max-w-2xl mx-auto">
              Before and after metrics from real client projects, showing the impact of professional web presence on business growth.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="metric-card sqyid-fade-up delay-1">
              <div className="text-3xl font-display font-bold text-sqyid-accent mb-2">2.8s → 0.9s</div>
              <div className="text-sm font-body text-sqyid-secondary mb-1">Page Load Time</div>
              <div className="text-xs font-body text-sqyid-secondary opacity-75">68% faster loading</div>
            </div>

            <div className="metric-card sqyid-fade-up delay-2">
              <div className="text-3xl font-display font-bold text-sqyid-accent mb-2">12% → 34%</div>
              <div className="text-sm font-body text-sqyid-secondary mb-1">Conversion Rate</div>
              <div className="text-xs font-body text-sqyid-secondary opacity-75">183% improvement</div>
            </div>

            <div className="metric-card sqyid-fade-up delay-3">
              <div className="text-3xl font-display font-bold text-sqyid-accent mb-2">45s → 3m 12s</div>
              <div className="text-sm font-body text-sqyid-secondary mb-1">Session Duration</div>
              <div className="text-xs font-body text-sqyid-secondary opacity-75">327% longer engagement</div>
            </div>

            <div className="metric-card sqyid-fade-up delay-4">
              <div className="text-3xl font-display font-bold text-sqyid-accent mb-2">68% → 8%</div>
              <div className="text-sm font-body text-sqyid-secondary mb-1">Bounce Rate</div>
              <div className="text-xs font-body text-sqyid-secondary opacity-75">88% reduction</div>
            </div>
          </div>

          <div className="mt-16 bg-sqyid-surface rounded-xl p-8">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-display font-bold text-sqyid-primary mb-4">
                  Revenue Impact Tracking
                </h3>
                <p className="font-body text-sqyid-secondary mb-6">
                  We don't just build websites—we track their impact on your bottom line. Every metric we monitor ties back to your business goals and revenue growth potential.
                </p>
                <div className="flex gap-4">
                  <div className="text-center">
                    <div className="text-xl font-display font-bold text-sqyid-accent">+$127K</div>
                    <div className="text-sm font-body text-sqyid-secondary">Avg. Revenue Increase</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-display font-bold text-sqyid-accent">4.2x</div>
                    <div className="text-sm font-body text-sqyid-secondary">ROI on Website Investment</div>
                  </div>
                </div>
              </div>
              <div className="quote-calculator">
                <h4 className="text-lg font-display font-bold text-sqyid-primary mb-4">
                  Quick Quote Calculator
                </h4>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-body text-sqyid-secondary mb-2">Pages Needed</label>
                      <input type="number" className="calculator-input w-full" placeholder="5" />
                    </div>
                    <div>
                      <label className="block text-sm font-body text-sqyid-secondary mb-2">E-commerce?</label>
                      <select className="calculator-input w-full">
                        <option>No</option>
                        <option>Basic Shop</option>
                        <option>Full Store</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-body text-sqyid-secondary mb-2">Timeline</label>
                    <select className="calculator-input w-full">
                      <option>Standard (6 weeks)</option>
                      <option>Rush (4 weeks) +20%</option>
                    </select>
                  </div>
                  <div className="bg-sqyid-surface rounded-lg p-4 text-center">
                    <div className="text-2xl font-display font-bold text-sqyid-accent">$8,900</div>
                    <div className="text-sm font-body text-sqyid-secondary">Estimated project cost</div>
                  </div>
                  <button className="w-full bg-sqyid-cta text-sqyid-cta-text font-body font-semibold py-3 rounded-lg hover:scale-105 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sqyid-accent focus-visible:ring-offset-2 focus-visible:ring-offset-sqyid-surface-alt">
                    Get Detailed Proposal
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - Split */}
      <section className="py-24 px-6 bg-sqyid-surface-alt">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="sqyid-slide-in">
              <h2 className="text-4xl font-display font-bold text-sqyid-primary mb-6">
                Ready to Cut Your Website Costs by 70%?
              </h2>
              <p className="text-lg font-body text-sqyid-secondary mb-8 leading-relaxed">
                Get the same quality websites that larger agencies charge $25K+ for, delivered faster and at a fraction of the cost. Our streamlined model means more value for your business, less overhead markup.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-sqyid-accent/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-sqyid-accent" />
                  </div>
                  <div>
                    <div className="font-display font-semibold text-sqyid-primary">4-6 Week Delivery</div>
                    <div className="text-sm font-body text-sqyid-secondary">vs 12-16 weeks at traditional agencies</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-sqyid-accent/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <DollarSign className="w-6 h-6 text-sqyid-accent" />
                  </div>
                  <div>
                    <div className="font-display font-semibold text-sqyid-primary">Transparent Pricing</div>
                    <div className="text-sm font-body text-sqyid-secondary">No hidden costs or surprise fees</div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-sqyid-accent/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="w-6 h-6 text-sqyid-accent" />
                  </div>
                  <div>
                    <div className="font-display font-semibold text-sqyid-primary">Revenue-Focused Results</div>
                    <div className="text-sm font-body text-sqyid-secondary">Built specifically for your business size</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="sqyid-fade-up delay-2">
              <div className="bg-sqyid-surface rounded-xl p-8 border border-sqyid-border">
                <h3 className="text-2xl font-display font-bold text-sqyid-primary mb-6">
                  Get Your Custom Quote
                </h3>
                <form className="space-y-6">
                  <div>
                    <label className="block text-sm font-body text-sqyid-secondary mb-2">
                      Business Name
                    </label>
                    <input 
                      type="text" 
                      className="calculator-input w-full" 
                      placeholder="Your business name"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-body text-sqyid-secondary mb-2">
                      Annual Revenue Range
                    </label>
                    <select className="calculator-input w-full">
                      <option>Select revenue range</option>
                      <option>$1M - $3M</option>
                      <option>$3M - $7M</option>
                      <option>$7M - $15M</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-body text-sqyid-secondary mb-2">
                      Project Type
                    </label>
                    <select className="calculator-input w-full">
                      <option>Select project type</option>
                      <option>New website</option>
                      <option>Website redesign</option>
                      <option>E-commerce site</option>
                      <option>Web application</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-body text-sqyid-secondary mb-2">
                      Email Address
                    </label>
                    <input 
                      type="email" 
                      className="calculator-input w-full" 
                      placeholder="you@company.com"
                    />
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-sqyid-cta text-sqyid-cta-text font-body font-semibold py-4 rounded-lg hover:scale-105 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sqyid-accent focus-visible:ring-offset-2 focus-visible:ring-offset-sqyid-surface"
                  >
                    Get My Custom Quote
                  </button>
                </form>

                <div className="mt-6 pt-6 border-t border-sqyid-border text-center">
                  <p className="text-sm font-body text-sqyid-secondary">
                    Free consultation • No obligation • 24-hour response time
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}