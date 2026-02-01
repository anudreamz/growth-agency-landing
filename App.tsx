
import React, { useState, useCallback } from 'react';
import { NavItem, StatItem, PricingTier, Testimonial, GrowthAnalysis } from './types';
import DashboardChart from './components/DashboardChart';
import AnalysisModal from './components/AnalysisModal';
import { generateGrowthStrategy } from './services/geminiService';

const NAV_ITEMS: NavItem[] = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Approach', href: '#approach' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

const STATS: StatItem[] = [
  { label: 'Avg. ROAS in 90 days', value: '4.5x', trend: '+15%' },
  { label: 'Revenue in 12 months', value: '$10M+', trend: '+22%' },
  { label: 'Growth in 6 months', value: '200%', trend: '+40%' },
];

const PRICING: PricingTier[] = [
  {
    name: 'Starter',
    bestFor: 'Emerging stores doing $20k-$50k monthly',
    description: 'Establish your brand with a rock-solid marketing foundation.',
    price: '$2,499',
    features: ['Paid Social Management', '2 Ad Creatives / mo', 'Weekly Reporting', 'Monthly Strategy Call'],
    cta: 'Get Started'
  },
  {
    name: 'Growth',
    bestFor: 'Brands ready to break $100k+ monthly',
    description: 'Scale aggressively with full-stack growth engineering.',
    price: '$4,999',
    features: ['All Starter Features', '8 Ad Creatives / mo', 'CRO Audit & Implementation', '24/7 Slack Support'],
    cta: 'Start Scaling',
    popular: true
  },
  {
    name: 'Scale',
    bestFor: 'Enterprise stores doing $500k+ monthly',
    description: 'Custom solutions for market-dominating brands.',
    price: 'Custom',
    features: ['Full Omnichannel Mgt', 'Unlimited Creative Assets', 'Dedicated Growth Director', 'In-house Content Production'],
    cta: 'Contact Sales'
  }
];

const TESTIMONIALS: Testimonial[] = [
  {
    quote: "Our ROAS improved from 1.8 to 5.2 in just 90 days. They are true growth partners.",
    author: "Sarah Jenkins",
    role: "CEO, Bloom & Coffee",
    avatar: "https://picsum.photos/seed/sarah/100/100",
    stars: 5
  },
  {
    quote: "CAC reduced by 40% while we doubled our daily spend. The insights are incredible.",
    author: "Marcus Reed",
    role: "Founder, Urban Tech",
    avatar: "https://picsum.photos/seed/marcus/100/100",
    stars: 5
  },
  {
    quote: "Tripled our monthly revenue without decreasing margins. Best business decision of the year.",
    author: "Elena Rodriguez",
    role: "Marketing Dir, PureLife",
    avatar: "https://picsum.photos/seed/elena/100/100",
    stars: 5
  }
];

const BRAND_LOGOS = [
  "Delmha Tea",
  "Wijaya Products",
  "NCG Travels",
  "ABC Construction",
  "Ceylo Villas"
];

const App: React.FC = () => {
  const [analysis, setAnalysis] = useState<GrowthAnalysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [contactForm, setContactForm] = useState({ name: '', email: '', storeType: 'E-commerce Brand', details: '' });

  const handleGetAnalysis = async () => {
    setLoading(true);
    try {
      const result = await generateGrowthStrategy("A fast-growing clothing brand looking to scale from $50k to $200k monthly on TikTok and Instagram.");
      setAnalysis(result);
    } catch (error) {
      console.error(error);
      alert("Failed to generate strategy. Make sure you have a valid API Key.");
    } finally {
      setLoading(false);
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Thanks ${contactForm.name}! Our growth team will be in touch shortly.`);
  };

  return (
    <div className="min-h-screen bg-background-light selection:bg-primary/20">
      {/* Navigation */}
      <header className="sticky top-0 z-50 glass-nav border-b border-[#e7ebf4]">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="size-8 bg-primary rounded-lg flex items-center justify-center text-white">
              <span className="material-symbols-outlined text-xl">trending_up</span>
            </div>
            <h2 className="text-xl font-extrabold tracking-tight">Growth Agency</h2>
          </div>
          <nav className="hidden md:flex items-center gap-10">
            {NAV_ITEMS.map(item => (
              <a key={item.label} href={item.href} className="text-sm font-semibold hover:text-primary transition-colors">
                {item.label}
              </a>
            ))}
          </nav>
          <button className="bg-primary hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg text-sm font-bold transition-all transform hover:scale-105">
            Book Call
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-16 pb-12 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="flex flex-col gap-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider w-fit">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Scaling partners for brands $20k-$500k/mo
            </div>
            <h1 className="text-5xl md:text-7xl font-black leading-[1.1] tracking-tight text-gray-900">
              Scale from $20k to <span className="text-primary">$500k+ monthly.</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-xl">
              Our data-led framework helps e-commerce stores triple revenue in under 6 months. We don't just buy ads; we engineer sustainable growth that hits your bottom line.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={handleGetAnalysis}
                className="bg-primary text-white h-14 px-8 rounded-lg text-base font-bold shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all flex items-center justify-center gap-2"
              >
                Get AI Growth Audit
                <span className="material-symbols-outlined">auto_awesome</span>
              </button>
              <button className="bg-white border border-gray-200 h-14 px-8 rounded-lg text-base font-bold hover:bg-gray-50 transition-all">
                View Success Stories
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -top-20 -right-20 w-80 h-80 bg-primary/20 rounded-full blur-[100px]"></div>
            <div className="relative z-10 bg-white rounded-2xl border border-gray-100 shadow-2xl overflow-hidden transform lg:rotate-2">
              <div className="p-4 bg-gray-50 border-b border-gray-100 flex items-center justify-between">
                <div className="flex gap-1.5">
                  <div className="size-3 rounded-full bg-red-400"></div>
                  <div className="size-3 rounded-full bg-yellow-400"></div>
                  <div className="size-3 rounded-full bg-green-400"></div>
                </div>
                <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Growth Dashboard</div>
              </div>
              <div className="p-8 space-y-6">
                <div className="bg-gradient-to-br from-primary/5 to-primary/20 rounded-xl relative p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold text-primary uppercase">Revenue Trend</span>
                    <span className="text-[10px] font-bold text-green-600 bg-green-50 px-1.5 py-0.5 rounded">+24% ↑</span>
                  </div>
                  <DashboardChart />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-[10px] font-bold text-gray-400 uppercase">Conversion</p>
                    <p className="text-xl font-bold text-primary">3.24%</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-[10px] font-bold text-gray-400 uppercase">AOV</p>
                    <p className="text-xl font-bold text-gray-900">$142.50</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-10 -left-10 size-48 bg-gradient-to-tr from-primary to-blue-300 rounded-3xl rotate-12 -z-10 opacity-50 blur-2xl"></div>
          </div>
        </div>
      </section>

      {/* Brand Logos Section */}
      <section className="pb-16 pt-8 bg-background-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col items-center gap-8">
            <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Trusted by 50+ scaling brands</p>
            <div className="flex flex-wrap justify-center items-center gap-6 md:gap-12 w-full">
              {BRAND_LOGOS.map((brand, idx) => (
                <div 
                  key={idx} 
                  className="px-6 py-3 rounded-xl border border-gray-200 bg-white/50 grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all cursor-default"
                >
                  <span className="text-sm md:text-base font-black text-gray-600 tracking-tight">{brand}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-y border-gray-100" id="services">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-center text-gray-400 mb-12">Tracked Performance</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {STATS.map(stat => (
              <div key={stat.label} className="group p-8 rounded-2xl border border-gray-100 hover:border-primary/30 transition-all text-center">
                <p className="text-gray-500 text-base font-medium mb-2">{stat.label}</p>
                <div className="flex items-center justify-center gap-2">
                  <p className="text-5xl font-black text-gray-900 group-hover:text-primary transition-colors">{stat.value}</p>
                  <span className="text-[#07883b] bg-green-50 px-2 py-1 rounded text-sm font-bold">{stat.trend}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-gray-50/50" id="approach">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-gray-900 mb-4">The Growth Blueprint</h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">A systematic, data-led approach to scaling e-commerce stores from baseline to breakthrough.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-px bg-gray-200 -z-10"></div>
            {[
              { 
                title: 'Audit', 
                icon: 'analytics', 
                desc: 'We analyze your attribution models and post-purchase surveys. Our team identifies leaks in your checkout funnel within 48 hours.' 
              },
              { 
                title: 'Strategy', 
                icon: 'tactic', 
                desc: 'Developing a custom 90-day roadmap with precise unit economic targets. We map out every touchpoint from cold traffic to repeat customer.' 
              },
              { 
                title: 'Execution', 
                icon: 'rocket_launch', 
                desc: 'Building high-velocity creative testing systems. Our media buyers manage over $5M in monthly spend across Meta, TikTok, and Google Ads.' 
              },
              { 
                title: 'Optimize', 
                icon: 'auto_graph', 
                desc: 'Scale winning assets with proprietary bidding strategies. We perform weekly CRO experiments to squeeze more value from every click.' 
              }
            ].map((step, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all transform hover:-translate-y-1">
                <div className="size-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-6">
                  <span className="material-symbols-outlined">{step.icon}</span>
                </div>
                <h3 className="text-xl font-bold mb-3">{idx + 1}. {step.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-black text-center mb-16">Loved by founders worldwide</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl border border-gray-100 flex flex-col h-full">
                <div className="flex gap-1 text-primary mb-4">
                  {[...Array(t.stars)].map((_, i) => (
                    <span key={i} className="material-symbols-outlined fill-1 text-lg">star</span>
                  ))}
                </div>
                <p className="text-gray-600 italic mb-8 flex-grow">"{t.quote}"</p>
                <div className="flex items-center gap-4">
                  <img className="size-12 rounded-full border-2 border-primary/10" src={t.avatar} alt={t.author} />
                  <div>
                    <h4 className="font-bold text-sm">{t.author}</h4>
                    <p className="text-xs text-gray-400 font-medium">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24 bg-gray-50" id="work">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-black mb-16">Simple, scalable pricing</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PRICING.map((tier, idx) => (
              <div 
                key={idx} 
                className={`relative p-10 rounded-3xl flex flex-col items-start bg-white border transition-all duration-500 ${tier.popular ? 'border-primary shadow-2xl shadow-primary/10 scale-105 z-10' : 'border-gray-200'}`}
              >
                {tier.popular && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest shadow-lg">Most Popular</div>
                )}
                <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-4">{tier.bestFor}</p>
                <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
                <p className="text-gray-400 text-sm mb-6 text-left">{tier.description}</p>
                <div className="flex items-baseline gap-1 mb-8">
                  <span className="text-4xl font-black">{tier.price}</span>
                  {tier.price !== 'Custom' && <span className="text-gray-400 text-sm font-bold">/mo</span>}
                </div>
                <ul className="space-y-4 mb-10 text-left w-full">
                  {tier.features.map(f => (
                    <li key={f} className="flex items-center gap-3 text-sm font-medium">
                      <span className="material-symbols-outlined text-primary text-sm">check_circle</span> {f}
                    </li>
                  ))}
                </ul>
                <button 
                  className={`w-full py-4 rounded-xl text-sm font-black transition-all mt-auto ${tier.popular ? 'bg-primary text-white hover:bg-blue-700 shadow-xl shadow-primary/20' : 'border border-gray-200 hover:bg-gray-50'}`}
                >
                  {tier.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24" id="contact">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-white p-12 rounded-3xl border border-gray-100 shadow-2xl">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-black mb-4">Ready for lift-off?</h2>
              <p className="text-gray-500">Book your free 30-minute growth audit with our specialists.</p>
            </div>
            <form className="space-y-6" onSubmit={handleContactSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Full Name</label>
                  <input 
                    required
                    value={contactForm.name}
                    onChange={e => setContactForm({...contactForm, name: e.target.value})}
                    className="w-full h-12 px-4 rounded-lg bg-gray-50 border-none focus:ring-2 focus:ring-primary text-sm font-medium" 
                    placeholder="John Doe" 
                    type="text"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Work Email</label>
                  <input 
                    required
                    value={contactForm.email}
                    onChange={e => setContactForm({...contactForm, email: e.target.value})}
                    className="w-full h-12 px-4 rounded-lg bg-gray-50 border-none focus:ring-2 focus:ring-primary text-sm font-medium" 
                    placeholder="john@brand.com" 
                    type="email"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">Monthly Revenue</label>
                <select 
                  value={contactForm.storeType}
                  onChange={e => setContactForm({...contactForm, storeType: e.target.value})}
                  className="w-full h-12 px-4 rounded-lg bg-gray-50 border-none focus:ring-2 focus:ring-primary text-sm font-medium appearance-none"
                >
                  <option>Below $20k</option>
                  <option>$20k - $50k</option>
                  <option>$50k - $200k</option>
                  <option>$200k - $500k</option>
                  <option>$500k+</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">Current Challenges</label>
                <textarea 
                  required
                  value={contactForm.details}
                  onChange={e => setContactForm({...contactForm, details: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg bg-gray-50 border-none focus:ring-2 focus:ring-primary text-sm font-medium" 
                  placeholder="e.g. Meta ads performance dropped, poor conversion rate, scaling issues..." 
                  rows={4}
                ></textarea>
              </div>
              <button 
                type="submit"
                className="w-full h-14 bg-primary text-white rounded-lg text-base font-bold shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all flex items-center justify-center gap-2"
              >
                Claim My Growth Audit
                <span className="material-symbols-outlined">rocket_launch</span>
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="size-6 bg-primary rounded flex items-center justify-center text-white">
              <span className="material-symbols-outlined text-xs">trending_up</span>
            </div>
            <h2 className="text-lg font-extrabold tracking-tight">Growth Agency</h2>
          </div>
          <p className="text-sm text-gray-400">© 2024 Growth Agency. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-400 hover:text-primary transition-colors"><span className="material-symbols-outlined">public</span></a>
            <a href="#" className="text-gray-400 hover:text-primary transition-colors"><span className="material-symbols-outlined">alternate_email</span></a>
            <a href="#" className="text-gray-400 hover:text-primary transition-colors"><span className="material-symbols-outlined">phone</span></a>
          </div>
        </div>
      </footer>

      {/* AI Analysis Modal */}
      <AnalysisModal 
        analysis={analysis} 
        loading={loading} 
        onClose={() => setAnalysis(null)} 
      />
    </div>
  );
};

export default App;
