import { Calculator, TrendingUp, Users, Zap, ArrowRight, Check, BarChart3 } from 'lucide-react'
import Image from 'next/image'

export default function HomePage() {
  return (
    <main className="min-h-screen bg-sqyid-bg">
      <style>{`
        @keyframes sqyid-fade-up {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .sqyid-fade-up { 
          animation: sqyid-fade-up 0.7s ease-out forwards; 
          opacity: 0; 
        }
        .sqyid-fade-up.delay-1 { animation-delay: 0.1s; }
        .sqyid-fade-up.delay-2 { animation-delay: 0.25s; }
        .sqyid-fade-up.delay-3 { animation-delay: 0.4s; }
        .sqyid-fade-up.delay-4 { animation-delay: 0.55s; }
        .sqyid-fade-up.delay-5 { animation-delay: 0.7s; }

        @keyframes meter-fill {
          from { width: 0%; }
          to { width: var(--target-width); }
        }
        .meter-bar {
          animation: meter-fill 1.2s ease-out forwards;
          animation-delay: 0.5s;
        }

        @keyframes counter-up {
          from { --num: 0; }
          to { --num: var(--target); }
        }
        .counter {
          counter-reset: num var(--num);
          animation: counter-up 1.5s ease-out forwards;
          animation-delay: 0.3s;
        }
        .counter::after {
          content: counter(num);
        }

        @media (prefers-reduced-motion: reduce) {
          .sqyid-fade-up, .meter-bar, .counter {
            animation: none;
            opacity: 1;
          }
        }
      `}</style>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-end justify-start overflow-hidden bg-gradient-mesh">
        <div className="absolute inset-0 bg-gradient-to-t from-sqyid-bg via-sqyid-bg/60 to-transparent"></div>
        
        <div className="relative z-10 container mx-auto px-6 pb-20 max-w-4xl">
          <div className="sqyid-fade-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-sqyid-border bg-sqyid-surface/80 backdrop-blur-sm mb-6">
              <span className="text-sqyid-accent font-medium text-sm">$1M-$15M Revenue Businesses</span>
            </div>
          </div>
          
          <h1 className="font-display text-5xl lg:text-7xl font-bold text-sqyid-primary mb-6 sqyid-fade-up delay-1">
            Professional Websites<br />
            <span className="text-sqyid-accent">Without Agency Prices</span>
          </h1>
          
          <p className="font-body text-xl text-sqyid-secondary max-w-2xl mb-8 sqyid-fade-up delay-2">
            SQYID delivers enterprise-quality web development to growing businesses at 40-60% below traditional agency rates through our streamlined, minimal-overhead approach.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 sqyid-fade-up delay-3">
            <button className="group px-8 py-4 bg-sqyid-cta hover:bg-sqyid-cta/90 text-sqyid-cta-text rounded-xl font-medium transition-colors duration-200 shadow-[var(--shadow-glow)] hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sqyid-accent focus-visible:ring-offset-2 focus-visible:ring-offset-sqyid-bg">
              Get Your Quote
              <ArrowRight className="inline-block ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </button>
            <button className="px-8 py-4 border border-sqyid-border text-sqyid-primary rounded-xl font-medium hover:bg-sqyid-surface transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sqyid-accent focus-visible:ring-offset-2 focus-visible:ring-offset-sqyid-bg">
              See Cost Breakdown
            </button>
          </div>
        </div>
        
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 sqyid-fade-up delay-4">
          <div className="w-6 h-10 border-2 border-sqyid-border rounded-full flex justify-center">
            <div className="w-1 h-3 bg-sqyid-accent rounded-full mt-2 animate-bounce"></div>
          </div>
        </div>
      </section>

      {/* Social Proof Line */}
      <section className="py-16 border-b border-sqyid-border">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <p className="font-body text-sqyid-secondary mb-4">
              Trusted by businesses generating $1M to $15M in annual revenue
            </p>
            <div className="flex justify-center items-center gap-8 text-sm text-sqyid-secondary">
              <span className="px-3 py-1 bg-sqyid-surface rounded-full">$2.5M Manufacturing</span>
              <span className="px-3 py-1 bg-sqyid-surface rounded-full">$8M Professional Services</span>
              <span className="px-3 py-1 bg-sqyid-surface rounded-full">$12M Retail Chain</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold text-sqyid-primary mb-4">
              Complete Web Solutions
            </h2>
            <p className="font-body text-xl text-sqyid-secondary max-w-2xl mx-auto">
              From custom development to performance optimization, we handle every aspect of your digital presence.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Large card */}
            <div className="md:col-span-2 group cursor-pointer">
              <div className="aspect-[16/10] bg-sqyid-surface rounded-2xl overflow-hidden mb-4 relative">
                <div className="absolute inset-0 bg-gradient-to-br from-sqyid-accent/20 to-transparent p-8 flex items-center">
                  <Zap className="h-12 w-12 text-sqyid-accent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-sqyid-bg/90 to-transparent">
                  <h3 className="font-display text-2xl font-bold text-sqyid-primary mb-2">Custom Web Development</h3>
                  <p className="text-sqyid-secondary">Tailored solutions built with modern frameworks and optimized for your business goals</p>
                </div>
              </div>
            </div>
            
            {/* Small card */}
            <div className="group cursor-pointer">
              <div className="aspect-[16/10] bg-sqyid-surface rounded-2xl overflow-hidden mb-4 relative">
                <div className="absolute inset-0 p-6 flex items-center justify-center">
                  <TrendingUp className="h-10 w-10 text-sqyid-accent" />
                </div>
              </div>
              <div className="ml-4">
                <h3 className="font-display text-xl font-bold text-sqyid-primary mb-2">Performance Optimization</h3>
                <p className="text-sqyid-secondary">Speed improvements that directly impact your conversion rates</p>
              </div>
            </div>
            
            {/* Medium card */}
            <div className="group cursor-pointer">
              <div className="aspect-[16/10] bg-sqyid-surface rounded-2xl overflow-hidden mb-4 relative">
                <div className="absolute inset-0 p-6 flex items-center justify-center">
                  <Users className="h-10 w-10 text-sqyid-accent" />
                </div>
              </div>
              <div className="ml-4">
                <h3 className="font-display text-xl font-bold text-sqyid-primary mb-2">User Experience Design</h3>
                <p className="text-sqyid-secondary">Interfaces designed for your customers, not just aesthetics</p>
              </div>
            </div>
            
            {/* Medium card */}
            <div className="md:col-span-2 group cursor-pointer">
              <div className="aspect-[16/10] bg-sqyid-surface rounded-2xl overflow-hidden mb-4 relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-sqyid-accent-light to-transparent p-8 flex items-end">
                  <div>
                    <BarChart3 className="h-10 w-10 text-sqyid-accent mb-4" />
                    <h3 className="font-display text-2xl font-bold text-sqyid-primary mb-2">Analytics & Conversion Tracking</h3>
                    <p className="text-sqyid-secondary">Data-driven insights to measure and improve your ROI</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overhead Breakdown - Signature Moment */}
      <section className="py-20 bg-sqyid-surface">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold text-sqyid-primary mb-4">
              How We Keep Costs Low
            </h2>
            <p className="font-body text-xl text-sqyid-secondary max-w-2xl mx-auto">
              Our streamlined operations eliminate the overhead that drives up traditional agency pricing.
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h3 className="font-display text-2xl font-bold text-sqyid-primary mb-8">Traditional Agency</h3>
                <div className="space-y-6">
                  <div className="group">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sqyid-secondary">Office Rent & Utilities</span>
                      <span className="text-sqyid-primary font-bold">25%</span>
                    </div>
                    <div className="h-2 bg-sqyid-bg rounded-full overflow-hidden">
                      <div className="h-full bg-red-500 rounded-full meter-bar" style={{'--target-width': '25%'} as any}></div>
                    </div>
                  </div>
                  
                  <div className="group">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sqyid-secondary">Sales & Account Management</span>
                      <span className="text-sqyid-primary font-bold">20%</span>
                    </div>
                    <div className="h-2 bg-sqyid-bg rounded-full overflow-hidden">
                      <div className="h-full bg-red-500 rounded-full meter-bar" style={{'--target-width': '20%'} as any}></div>
                    </div>
                  </div>
                  
                  <div className="group">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sqyid-secondary">Administrative Staff</span>
                      <span className="text-sqyid-primary font-bold">15%</span>
                    </div>
                    <div className="h-2 bg-sqyid-bg rounded-full overflow-hidden">
                      <div className="h-full bg-red-500 rounded-full meter-bar" style={{'--target-width': '15%'} as any}></div>
                    </div>
                  </div>
                  
                  <div className="group">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sqyid-secondary">Development Work</span>
                      <span className="text-sqyid-primary font-bold">40%</span>
                    </div>
                    <div className="h-2 bg-sqyid-bg rounded-full overflow-hidden">
                      <div className="h-full bg-sqyid-accent rounded-full meter-bar" style={{'--target-width': '40%'} as any}></div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="font-display text-2xl font-bold text-sqyid-primary mb-8">SQYID Approach</h3>
                <div className="space-y-6">
                  <div className="group">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sqyid-secondary">Remote Operations</span>
                      <span className="text-sqyid-primary font-bold">5%</span>
                    </div>
                    <div className="h-2 bg-sqyid-bg rounded-full overflow-hidden">
                      <div className="h-full bg-sqyid-accent rounded-full meter-bar" style={{'--target-width': '5%'} as any}></div>
                    </div>
                  </div>
                  
                  <div className="group">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sqyid-secondary">Direct Client Communication</span>
                      <span className="text-sqyid-primary font-bold">10%</span>
                    </div>
                    <div className="h-2 bg-sqyid-bg rounded-full overflow-hidden">
                      <div className="h-full bg-sqyid-accent rounded-full meter-bar" style={{'--target-width': '10%'} as any}></div>
                    </div>
                  </div>
                  
                  <div className="group">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sqyid-secondary">Lean Team Structure</span>
                      <span className="text-sqyid-primary font-bold">5%</span>
                    </div>
                    <div className="h-2 bg-sqyid-bg rounded-full overflow-hidden">
                      <div className="h-full bg-sqyid-accent rounded-full meter-bar" style={{'--target-width': '5%'} as any}></div>
                    </div>
                  </div>
                  
                  <div className="group">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sqyid-secondary">Development Work</span>
                      <span className="text-sqyid-primary font-bold">80%</span>
                    </div>
                    <div className="h-2 bg-sqyid-bg rounded-full overflow-hidden">
                      <div className="h-full bg-sqyid-accent rounded-full meter-bar" style={{'--target-width': '80%'} as any}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="text-center mt-12 p-8 border border-sqyid-border rounded-2xl bg-sqyid-surface-alt">
              <div className="text-4xl font-display font-bold text-sqyid-accent mb-2">40-60% Savings</div>
              <p className="text-sqyid-secondary">More budget goes to your actual website, not overhead costs</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Comparison Table */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold text-sqyid-primary mb-4">
              Transparent Pricing Comparison
            </h2>
            <p className="font-body text-xl text-sqyid-secondary max-w-2xl mx-auto">
              See exactly how much you save with our streamlined approach versus traditional agencies.
            </p>
          </div>
          
          <div className="max-w-5xl mx-auto overflow-x-auto">
            <table className="w-full border border-sqyid-border rounded-2xl overflow-hidden">
              <thead className="bg-sqyid-surface">
                <tr>
                  <th className="text-left p-6 font-display font-bold text-sqyid-primary">Project Scope</th>
                  <th className="text-center p-6 font-display font-bold text-sqyid-primary">Traditional Agency</th>
                  <th className="text-center p-6 font-display font-bold text-sqyid-accent bg-sqyid-accent-light">SQYID Price</th>
                  <th className="text-center p-6 font-display font-bold text-sqyid-primary">Your Savings</th>
                </tr>
              </thead>
              <tbody className="bg-sqyid-surface-alt">
                <tr className="border-t border-sqyid-border">
                  <td className="p-6 font-medium text-sqyid-primary">5-Page Business Website</td>
                  <td className="p-6 text-center text-sqyid-secondary">$8,000 - $15,000</td>
                  <td className="p-6 text-center font-bold text-sqyid-accent bg-sqyid-accent-light">$4,500 - $7,500</td>
                  <td className="p-6 text-center font-bold text-green-400">$3,500 - $7,500</td>
                </tr>
                <tr className="border-t border-sqyid-border">
                  <td className="p-6 font-medium text-sqyid-primary">E-commerce Platform</td>
                  <td className="p-6 text-center text-sqyid-secondary">$15,000 - $30,000</td>
                  <td className="p-6 text-center font-bold text-sqyid-accent bg-sqyid-accent-light">$8,500 - $16,000</td>
                  <td className="p-6 text-center font-bold text-green-400">$6,500 - $14,000</td>
                </tr>
                <tr className="border-t border-sqyid-border">
                  <td className="p-6 font-medium text-sqyid-primary">Custom Web Application</td>
                  <td className="p-6 text-center text-sqyid-secondary">$25,000 - $50,000</td>
                  <td className="p-6 text-center font-bold text-sqyid-accent bg-sqyid-accent-light">$12,000 - $25,000</td>
                  <td className="p-6 text-center font-bold text-green-400">$13,000 - $25,000</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Quick Quote Calculator */}
      <section className="py-20 bg-sqyid-surface">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-display text-4xl font-bold text-sqyid-primary mb-4">
                Quick Quote Calculator
              </h2>
              <p className="font-body text-xl text-sqyid-secondary">
                Get an instant estimate based on your project requirements.
              </p>
            </div>
            
            <div className="bg-sqyid-surface-alt rounded-2xl p-8 border border-sqyid-border">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-display text-xl font-bold text-sqyid-primary mb-6">Project Details</h3>
                  
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sqyid-primary font-medium mb-2">Website Type</label>
                      <select className="w-full p-3 bg-sqyid-bg border border-sqyid-border rounded-lg text-sqyid-primary focus:border-sqyid-accent focus:outline-none focus:ring-2 focus:ring-sqyid-accent/20">
                        <option>Business/Marketing Site</option>
                        <option>E-commerce Store</option>
                        <option>Web Application</option>
                        <option>Portfolio/Gallery</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sqyid-primary font-medium mb-2">Number of Pages</label>
                      <select className="w-full p-3 bg-sqyid-bg border border-sqyid-border rounded-lg text-sqyid-primary focus:border-sqyid-accent focus:outline-none focus:ring-2 focus:ring-sqyid-accent/20">
                        <option>1-5 pages</option>
                        <option>6-15 pages</option>
                        <option>16-30 pages</option>
                        <option>30+ pages</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sqyid-primary font-medium mb-2">Annual Revenue</label>
                      <select className="w-full p-3 bg-sqyid-bg border border-sqyid-border rounded-lg text-sqyid-primary focus:border-sqyid-accent focus:outline-none focus:ring-2 focus:ring-sqyid-accent/20">
                        <option>$1M - $3M</option>
                        <option>$3M - $7M</option>
                        <option>$7M - $12M</option>
                        <option>$12M - $15M</option>
                      </select>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="font-display text-xl font-bold text-sqyid-primary mb-6">Estimated Investment</h3>
                  
                  <div className="bg-sqyid-bg rounded-xl p-6 border border-sqyid-border">
                    <div className="text-center">
                      <div className="text-4xl font-display font-bold text-sqyid-accent mb-2">$4,500 - $7,500</div>
                      <p className="text-sqyid-secondary mb-4">Based on your selections</p>
                      
                      <div className="text-sm text-sqyid-secondary mb-6">
                        <div className="flex justify-between">
                          <span>Traditional Agency Price:</span>
                          <span className="line-through">$8,000 - $15,000</span>
                        </div>
                        <div className="flex justify-between font-bold text-green-400">
                          <span>Your Savings:</span>
                          <span>$3,500 - $7,500</span>
                        </div>
                      </div>
                      
                      <button className="w-full px-6 py-3 bg-sqyid-cta hover:bg-sqyid-cta/90 text-sqyid-cta-text rounded-lg font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sqyid-accent focus-visible:ring-offset-2 focus-visible:ring-offset-sqyid-bg">
                        Get Detailed Quote
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Performance Metrics */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold text-sqyid-primary mb-4">
              Before/After Performance Results
            </h2>
            <p className="font-body text-xl text-sqyid-secondary max-w-2xl mx-auto">
              Real performance improvements from recent client projects.
            </p>
          </div>
          
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-sqyid-surface rounded-2xl p-8 border border-sqyid-border">
              <h3 className="font-display text-xl font-bold text-sqyid-primary mb-6">Page Load Speed</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sqyid-secondary">Before:</span>
                  <span className="text-red-400 font-bold">4.2s</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sqyid-secondary">After:</span>
                  <span className="text-sqyid-accent font-bold">1.1s</span>
                </div>
                <div className="text-center pt-4 border-t border-sqyid-border">
                  <span className="text-2xl font-bold text-green-400">74% Faster</span>
                </div>
              </div>
            </div>
            
            <div className="bg-sqyid-surface rounded-2xl p-8 border border-sqyid-border">
              <h3 className="font-display text-xl font-bold text-sqyid-primary mb-6">Conversion Rate</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sqyid-secondary">Before:</span>
                  <span className="text-red-400 font-bold">2.1%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sqyid-secondary">After:</span>
                  <span className="text-sqyid-accent font-bold">4.8%</span>
                </div>
                <div className="text-center pt-4 border-t border-sqyid-border">
                  <span className="text-2xl font-bold text-green-400">129% Increase</span>
                </div>
              </div>
            </div>
            
            <div className="bg-sqyid-surface rounded-2xl p-8 border border-sqyid-border">
              <h3 className="font-display text-xl font-bold text-sqyid-primary mb-6">Mobile Score</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sqyid-secondary">Before:</span>
                  <span className="text-red-400 font-bold">34/100</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sqyid-secondary">After:</span>
                  <span className="text-sqyid-accent font-bold">96/100</span>
                </div>
                <div className="text-center pt-4 border-t border-sqyid-border">
                  <span className="text-2xl font-bold text-green-400">182% Better</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Row */}
      <section className="py-20 bg-sqyid-surface">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-display font-bold text-sqyid-accent mb-2 counter" style={{'--target': 50, '--num': 0} as any}></div>
              <p className="text-sqyid-secondary">Average Cost Savings (%)</p>
            </div>
            <div>
              <div className="text-4xl font-display font-bold text-sqyid-accent mb-2">$15M</div>
              <p className="text-sqyid-secondary">Max Client Revenue</p>
            </div>
            <div>
              <div className="text-4xl font-display font-bold text-sqyid-accent mb-2 counter" style={{'--target': 30, '--num': 0} as any}></div>
              <p className="text-sqyid-secondary">Days Average Delivery</p>
            </div>
            <div>
              <div className="text-4xl font-display font-bold text-sqyid-accent mb-2 counter" style={{'--target': 95, '--num': 0} as any}></div>
              <p className="text-sqyid-secondary">Client Satisfaction (%)</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
            <div className="lg:col-span-2">
              <div className="aspect-square bg-sqyid-surface rounded-2xl border border-sqyid-border flex items-center justify-center">
                <Calculator className="h-24 w-24 text-sqyid-accent" />
              </div>
            </div>
            
            <div className="lg:col-span-3">
              <h2 className="font-display text-4xl font-bold text-sqyid-primary mb-6">
                Built for Growing Businesses
              </h2>
              <div className="space-y-6 text-lg text-sqyid-secondary">
                <p>
                  SQYID was founded on a simple principle: professional web development shouldn't be 
                  exclusive to Fortune 500 companies. Small and mid-sized businesses deserve the same 
                  quality without the enterprise markup.
                </p>
                <p>
                  By eliminating traditional agency overhead—expensive offices, large sales teams, 
                  and bloated administrative costs—we pass those savings directly to our clients. 
                  Our lean, remote-first approach means more of your budget goes into building your 
                  actual website.
                </p>
                <p>
                  We specifically target businesses with $1M-$15M in annual revenue because we understand 
                  your needs: professional results with budget accountability. Every project includes 
                  transparent pricing, direct developer communication, and measurable performance improvements.
                </p>
              </div>
              
              <div className="mt-8">
                <button className="px-8 py-4 bg-sqyid-cta hover:bg-sqyid-cta/90 text-sqyid-cta-text rounded-xl font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sqyid-accent focus-visible:ring-offset-2 focus-visible:ring-offset-sqyid-bg">
                  Learn More About Our Process
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Split Section */}
      <section className="py-20 bg-sqyid-surface">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="font-display text-4xl font-bold text-sqyid-primary mb-6">
                  Ready to Save 40-60% on Your Next Website?
                </h2>
                <p className="font-body text-xl text-sqyid-secondary mb-8">
                  Get a detailed quote showing exactly how much you'll save compared to traditional 
                  agency pricing. No hidden costs, no surprise fees—just transparent pricing for 
                  professional results.
                </p>
                
                <div className="flex items-center space-x-4 text-sqyid-secondary mb-8">
                  <Check className="h-5 w-5 text-sqyid-accent" />
                  <span>Free detailed project assessment</span>
                </div>
                <div className="flex items-center space-x-4 text-sqyid-secondary mb-8">
                  <Check className="h-5 w-5 text-sqyid-accent" />
                  <span>Transparent cost breakdown</span>
                </div>
                <div className="flex items-center space-x-4 text-sqyid-secondary">
                  <Check className="h-5 w-5 text-sqyid-accent" />
                  <span>Direct developer communication</span>
                </div>
              </div>
              
              <div>
                <div className="bg-sqyid-surface-alt rounded-2xl p-8 border border-sqyid-border">
                  <h3 className="font-display text-2xl font-bold text-sqyid-primary mb-6">Get Your Quote</h3>
                  
                  <form className="space-y-6">
                    <div>
                      <label className="block text-sqyid-primary font-medium mb-2">Business Name</label>
                      <input 
                        type="text" 
                        className="w-full p-3 bg-sqyid-bg border border-sqyid-border rounded-lg text-sqyid-primary placeholder-sqyid-secondary focus:border-sqyid-accent focus:outline-none focus:ring-2 focus:ring-sqyid-accent/20" 
                        placeholder="Your company name"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sqyid-primary font-medium mb-2">Annual Revenue</label>
                      <select className="w-full p-3 bg-sqyid-bg border border-sqyid-border rounded-lg text-sqyid-primary focus:border-sqyid-accent focus:outline-none focus:ring-2 focus:ring-sqyid-accent/20">
                        <option>$1M - $3M</option>
                        <option>$3M - $7M</option>
                        <option>$7M - $12M</option>
                        <option>$12M - $15M</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sqyid-primary font-medium mb-2">Project Type</label>
                      <select className="w-full p-3 bg-sqyid-bg border border-sqyid-border rounded-lg text-sqyid-primary focus:border-sqyid-accent focus:outline-none focus:ring-2 focus:ring-sqyid-accent/20">
                        <option>New Website</option>
                        <option>Website Redesign</option>
                        <option>E-commerce Store</option>
                        <option>Web Application</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sqyid-primary font-medium mb-2">Timeline</label>
                      <select className="w-full p-3 bg-sqyid-bg border border-sqyid-border rounded-lg text-sqyid-primary focus:border-sqyid-accent focus:outline-none focus:ring-2 focus:ring-sqyid-accent/20">
                        <option>ASAP</option>
                        <option>Within 1 month</option>
                        <option>Within 3 months</option>
                        <option>Flexible</option>
                      </select>
                    </div>
                    
                    <button className="w-full px-8 py-4 bg-sqyid-cta hover:bg-sqyid-cta/90 text-sqyid-cta-text rounded-xl font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sqyid-accent focus-visible:ring-offset-2 focus-visible:ring-offset-sqyid-surface-alt">
                      Get My Custom Quote
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}