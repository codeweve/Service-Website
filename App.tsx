
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Menu, X, ArrowRight, ShoppingCart, Calendar, Check, Github, 
  ExternalLink, Code, Layers, Zap, Database, Globe, Smartphone, ShieldCheck, Star, Trophy, Code2, 
  MessageCircle, Mail, Youtube, Facebook, Linkedin, Layout, TrendingUp
} from 'lucide-react';
import { PROJECTS, PRICING_TIERS, PRODUCTS, PROCESS_STEPS, SERVICE_CATEGORIES, MARKETPLACES, SOCIAL_LINKS, TESTIMONIALS } from './constants';

const FloatingSocials = () => (
  <div className="fixed bottom-8 left-8 z-[60] hidden xl:flex flex-col gap-3">
    {SOCIAL_LINKS.slice(0, 4).map((link) => (
      <a
        key={link.platform}
        href={link.url}
        target="_blank"
        rel="noopener noreferrer"
        className="w-12 h-12 glass-card rounded-2xl flex items-center justify-center group hover:scale-110 transition-all border-white/5"
        style={{ '--hover-color': link.color } as any}
      >
        <link.icon 
          size={20} 
          className="text-slate-400 group-hover:text-[var(--hover-color)] transition-colors" 
        />
        <div className="absolute left-16 px-3 py-1 bg-midnight border border-white/10 rounded-lg text-[10px] font-black uppercase tracking-widest text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
          {link.platform}
        </div>
      </a>
    ))}
  </div>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Expertise', href: '#expertise' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Store', href: '#store' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-midnight/80 backdrop-blur-md border-b border-white/10 py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className="text-2xl font-bold tracking-tighter flex items-center gap-2 group">
          <div className="w-8 h-8 bg-neonCyan rounded-lg flex items-center justify-center group-hover:rotate-12 transition-transform">
            <Code className="text-midnight w-5 h-5" />
          </div>
          <span>Code<span className="text-neonCyan">Weve</span></span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-sm font-medium hover:text-neonCyan transition-colors text-slate-300">
              {link.name}
            </a>
          ))}
          <a href="#booking" className="px-5 py-2 bg-neonCyan/10 border border-neonCyan/30 text-neonCyan rounded-full text-sm font-semibold hover:bg-neonCyan hover:text-midnight transition-all">
            Book a Call
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-midnight border-b border-white/10 p-6 flex flex-col gap-4 md:hidden shadow-2xl"
          >
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} onClick={() => setIsOpen(false)} className="text-lg font-medium py-2">
                {link.name}
              </a>
            ))}
            <a href="#booking" onClick={() => setIsOpen(false)} className="w-full text-center py-3 bg-neonCyan text-midnight rounded-xl font-bold">
              Book a Call
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const MarketplaceTicker = () => (
  <div className="w-full py-12 border-y border-white/5 bg-midnight/30 overflow-hidden relative">
    <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-midnight to-transparent z-10" />
    <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-midnight to-transparent z-10" />
    <div className="flex animate-marquee whitespace-nowrap items-center">
      {[...MARKETPLACES, ...MARKETPLACES].map((m, idx) => (
        <div key={idx} className="mx-12 flex items-center gap-4 group cursor-default">
          <div 
            className="w-10 h-10 rounded-xl flex items-center justify-center border border-white/10 transition-all group-hover:scale-110"
            style={{ color: m.color, backgroundColor: `${m.color}10` }}
          >
            <Star size={18} fill="currentColor" />
          </div>
          <span className="text-xl font-black uppercase tracking-widest text-slate-500 group-hover:text-white transition-colors">
            {m.name}
          </span>
        </div>
      ))}
    </div>
  </div>
);

const Hero = () => (
  <section className="relative pt-32 pb-16 md:pt-48 md:pb-24 overflow-hidden">
    <div className="absolute inset-0 grid-pattern opacity-20 pointer-events-none" />
    <div className="absolute top-1/4 -right-20 w-96 h-96 bg-neonCyan/10 blur-[120px] rounded-full animate-pulse-slow" />
    
    <div className="max-w-7xl mx-auto px-6 relative z-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center text-left">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neonCyan/10 border border-neonCyan/20 text-neonCyan text-[10px] font-black uppercase tracking-[0.2em] mb-8 shadow-lg shadow-neonCyan/5 animate-pulse">
            <Trophy size={14} /> 200+ Closed Testing Orders Done
          </div>
          <h1 className="text-5xl md:text-7xl xl:text-8xl font-black leading-[1.05] mb-8 tracking-tight">
            Elite App & <br /> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neonCyan to-blue-400 neon-glow">
              SaaS Engineering
            </span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-xl mb-12 font-medium leading-relaxed">
            Architecting modern digital products with React Native, Node.js, and Python. We specialize in launching apps smoothly by mastering the <span className="text-white border-b border-neonCyan">Google Play Closed Testing</span> phase.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 justify-start">
            <a href="#booking" className="w-full sm:w-auto px-8 py-4 bg-neonCyan text-midnight font-bold rounded-xl flex items-center justify-center gap-2 hover:scale-105 transition-transform group shadow-lg shadow-neonCyan/20">
              Book a Service <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#store" className="w-full sm:w-auto px-8 py-4 bg-white/5 border border-white/10 font-bold rounded-xl hover:bg-white/10 transition-colors backdrop-blur-sm">
              Browse Store
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, x: 30 }}
          whileInView={{ opacity: 1, scale: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative hidden lg:block"
        >
          <div className="relative z-10 glass-card p-4 rounded-[3.5rem] border-white/10 bg-white/[0.01] shadow-2xl transform rotate-2 hover:rotate-0 transition-all duration-700">
            <img 
              src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1000" 
              alt="Elite Engineering" 
              className="rounded-[3rem] w-full aspect-square object-cover"
            />
            {/* Overlay Elements */}
            <div className="absolute -bottom-10 -left-10 glass-card p-6 rounded-3xl border-neonCyan/20 animate-bounce shadow-2xl shadow-neonCyan/20">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-neonCyan rounded-full flex items-center justify-center text-midnight font-black shadow-lg shadow-neonCyan/30">
                  200+
                </div>
                <div>
                  <div className="text-[10px] font-black uppercase text-neonCyan tracking-widest">Successful Tests</div>
                  <div className="text-[10px] text-slate-400">Google Play Verified</div>
                </div>
              </div>
            </div>
            <div className="absolute -top-6 -right-6 glass-card p-4 rounded-2xl border-blue-500/20 shadow-xl backdrop-blur-xl">
               <ShieldCheck size={24} className="text-neonCyan animate-pulse" />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

const ExpertiseTabs = () => {
  const [activeTab, setActiveTab] = useState(SERVICE_CATEGORIES[0].id);
  const activeService = SERVICE_CATEGORIES.find(s => s.id === activeTab)!;

  return (
    <section id="expertise" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 italic uppercase tracking-tighter">Core <span className="text-neonCyan">Expertise</span></h2>
          <p className="text-slate-400">Specialized technical solutions reordered by demand.</p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {SERVICE_CATEGORIES.map(category => (
            <button
              key={category.id}
              onClick={() => setActiveTab(category.id)}
              className={`flex items-center gap-3 px-6 py-3 rounded-2xl border transition-all duration-300 font-bold text-sm ${
                activeTab === category.id 
                ? 'bg-neonCyan/20 border-neonCyan text-neonCyan shadow-lg shadow-neonCyan/10' 
                : 'bg-white/5 border-white/10 text-slate-400 hover:border-white/20'
              }`}
            >
              <category.icon size={18} />
              {category.label}
            </button>
          ))}
        </div>

        <div className="min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
            >
              <div className="glass-card p-8 md:p-12 rounded-[40px] border-neonCyan/20 bg-white/[0.01]">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-neonCyan/10 rounded-xl flex items-center justify-center border border-neonCyan/20">
                    <activeService.icon className="text-neonCyan" size={24} />
                  </div>
                  <h3 className="text-3xl font-black uppercase tracking-tight">{activeService.title}</h3>
                </div>
                <p className="text-slate-400 text-lg leading-relaxed mb-8">
                  {activeService.description}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  {activeService.highlights?.map(h => (
                    <div key={h} className="flex items-center gap-2 text-sm font-bold text-neonCyan">
                      <Star size={14} fill="currentColor" /> {h}
                    </div>
                  ))}
                </div>
                <a href="#booking" className="inline-flex items-center gap-2 px-8 py-3 bg-neonCyan text-midnight font-bold rounded-xl hover:scale-105 transition-transform shadow-lg shadow-neonCyan/10">
                  Book Service <ArrowRight size={18} />
                </a>
              </div>

              <div className="space-y-6">
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 mb-4 border-l-2 border-neonCyan pl-4">Technologies & Expertise</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {activeService.skills.map((skill, i) => (
                    <motion.div 
                      key={skill}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="p-4 bg-white/[0.03] border border-white/10 rounded-2xl flex items-center gap-3 hover:border-neonCyan/30 hover:bg-white/[0.05] transition-all group"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-neonCyan group-hover:scale-150 transition-transform" />
                      <span className="font-mono text-sm tracking-tight text-slate-300">{skill}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

const Portfolio = () => {
  const [filter, setFilter] = useState('All');
  const filteredProjects = filter === 'All' ? PROJECTS : PROJECTS.filter(p => p.category === filter);

  return (
    <section id="portfolio" className="py-24 bg-midnight relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <div>
            <div className="inline-flex items-center gap-2 text-neonCyan mb-4">
              <TrendingUp size={16} /> <span className="text-[10px] font-black uppercase tracking-[0.3em]">Our Track Record</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black mb-4 uppercase italic">Showcase <span className="text-neonCyan">Vault</span></h2>
            <p className="text-slate-400 max-w-lg">A deep dive into our mobile architectures, SaaS ecosystems, and testing successes.</p>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {['All', 'Apps', 'SaaS', 'Web', 'Testing'].map(tag => (
              <button 
                key={tag} 
                onClick={() => setFilter(tag)}
                className={`px-5 py-2 rounded-full border transition-all text-xs font-bold ${
                  filter === tag ? 'bg-neonCyan border-neonCyan text-midnight' : 'border-white/10 text-slate-400 hover:border-neonCyan'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[300px]">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const spanClass = {
                normal: 'col-span-1 row-span-1',
                large: 'md:col-span-2 md:row-span-2',
                tall: 'md:col-span-1 md:row-span-2',
                wide: 'md:col-span-2 md:row-span-1',
              }[project.span];

              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className={`${spanClass} relative group rounded-[2.5rem] overflow-hidden border border-white/10`}
                >
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/40 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-500" />
                  
                  <div className="absolute inset-0 p-8 flex flex-col justify-end">
                    <div className="translate-y-6 group-hover:translate-y-0 transition-transform duration-500">
                      <div className="flex gap-2 mb-4">
                        {project.tech.map(t => (
                          <span key={t} className="px-2 py-1 bg-neonCyan/10 border border-neonCyan/20 text-neonCyan text-[8px] font-black uppercase rounded-lg">
                            {t}
                          </span>
                        ))}
                      </div>
                      <span className="text-[10px] font-black text-neonCyan tracking-[0.2em] uppercase mb-1 block">{project.category}</span>
                      <h3 className="text-2xl font-black text-white mb-4">{project.title}</h3>
                      
                      <div className="max-h-0 group-hover:max-h-20 overflow-hidden transition-all duration-500">
                        <p className="text-xs text-slate-300 leading-relaxed italic mb-4">"Result: {project.outcome}"</p>
                        <div className="flex gap-4">
                          <button className="text-xs font-black uppercase text-neonCyan border-b border-neonCyan/50 pb-0.5 hover:border-neonCyan transition-all">View Outcome</button>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="absolute top-6 right-6 w-12 h-12 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ExternalLink className="text-neonCyan w-5 h-5" />
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

const Testimonials = () => (
  <section className="py-24 bg-midnight/80 border-y border-white/5 overflow-hidden">
    <div className="max-w-7xl mx-auto px-6 mb-16 text-center">
      <h2 className="text-3xl font-black italic uppercase tracking-tighter mb-4">Client <span className="text-neonCyan">Praise</span></h2>
      <p className="text-slate-500 text-sm">Real feedback from verified marketplace orders.</p>
    </div>
    
    <div className="flex animate-marquee whitespace-nowrap">
      {[...TESTIMONIALS, ...TESTIMONIALS].map((t, idx) => (
        <div key={idx} className="mx-6 w-[400px] flex-shrink-0 glass-card p-10 rounded-[3rem] border-white/5">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 bg-neonCyan/10 rounded-2xl flex items-center justify-center border border-neonCyan/20">
              <Star size={20} className="text-neonCyan" fill="currentColor" />
            </div>
            <div>
              <h4 className="font-bold text-white tracking-tight">{t.name}</h4>
              <span className="text-[10px] text-neonCyan font-black uppercase tracking-widest">{t.platform} User</span>
            </div>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed italic break-words whitespace-normal font-medium">
            "{t.text}"
          </p>
        </div>
      ))}
    </div>
  </section>
);

const Pricing = () => (
  <section id="pricing" className="py-24 relative overflow-hidden">
    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/10 blur-[150px] rounded-full pointer-events-none" />
    
    <div className="max-w-7xl mx-auto px-6 relative z-10">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold mb-4 italic tracking-tight uppercase">Service <span className="text-neonCyan">Tiers</span></h2>
        <p className="text-slate-400">Specialized solutions for closed testing and full-scale builds.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {PRICING_TIERS.map((tier, idx) => (
          <motion.div
            key={tier.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className={`glass-card p-10 rounded-3xl relative flex flex-col ${tier.recommended ? 'ring-2 ring-neonCyan/50 scale-105 z-10' : ''}`}
          >
            {tier.recommended && (
              <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-neonCyan text-midnight text-[10px] font-black uppercase tracking-widest px-4 py-1 rounded-full shadow-lg shadow-neonCyan/20">
                Premium Choice
              </span>
            )}
            <div className="mb-8">
              <h3 className="text-xl font-bold mb-2 uppercase tracking-wide">{tier.name}</h3>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-black">{tier.price}</span>
                {tier.price !== 'Custom' && <span className="text-slate-500 text-sm">/ project</span>}
              </div>
              <p className="mt-4 text-sm text-slate-400 leading-relaxed">{tier.description}</p>
            </div>

            <div className="space-y-4 mb-10 flex-grow">
              {tier.features.map(feature => (
                <div key={feature} className="flex items-center gap-3 text-sm">
                  <div className="w-5 h-5 rounded-full bg-neonCyan/20 flex items-center justify-center">
                    <Check className="text-neonCyan w-3 h-3" />
                  </div>
                  <span className="text-slate-300">{feature}</span>
                </div>
              ))}
            </div>

            <a href="#booking" className={`w-full py-4 text-center font-bold rounded-xl transition-all ${tier.recommended ? 'bg-neonCyan text-midnight hover:shadow-lg shadow-neonCyan/20' : 'bg-white/5 border border-white/10 hover:bg-white/10'}`}>
              Get Started
            </a>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Store = () => (
  <section id="store" className="py-24">
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
        <div>
          <h2 className="text-4xl font-bold mb-4 uppercase italic tracking-tighter">Code <span className="text-neonCyan">Market</span></h2>
          <p className="text-slate-400">Full source code for app boilerplates and SaaS modules.</p>
        </div>
        <a href="#" className="flex items-center gap-2 text-neonCyan font-bold group">
          View All <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {PRODUCTS.map((product, idx) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.05 }}
            className="glass-card rounded-3xl overflow-hidden flex flex-col group border-white/5"
          >
            <div className="h-48 overflow-hidden relative">
              <img src={product.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform" alt={product.name} />
              <div className="absolute top-3 right-3 px-3 py-1 bg-midnight/80 backdrop-blur-sm rounded-full border border-white/10 text-xs font-bold text-neonCyan">
                ${product.price}
              </div>
            </div>
            <div className="p-6 flex-grow flex flex-col">
              <div className="flex gap-2 mb-4 overflow-x-auto pb-1 scrollbar-hide">
                {product.tech.map(t => (
                  <span key={t} className="px-2 py-0.5 bg-white/5 rounded text-[10px] uppercase font-mono text-slate-400 whitespace-nowrap">
                    {t}
                  </span>
                ))}
              </div>
              <h3 className="text-lg font-bold mb-6 group-hover:text-neonCyan transition-colors">{product.name}</h3>
              <button className="mt-auto w-full py-3 bg-white/5 hover:bg-neonCyan hover:text-midnight transition-all rounded-xl text-sm font-bold flex items-center justify-center gap-2">
                <ShoppingCart className="w-4 h-4" /> Buy Source
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Booking = () => (
  <section id="booking" className="py-24 bg-midnight relative overflow-hidden">
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neonCyan/5 blur-[150px] rounded-full pointer-events-none" />
    
    <div className="max-w-4xl mx-auto px-6 relative z-10">
      <div className="glass-card p-10 md:p-16 rounded-[40px] text-center border-neonCyan/20">
        <div className="w-20 h-20 bg-neonCyan/10 rounded-3xl flex items-center justify-center mx-auto mb-10 border border-neonCyan/30 shadow-xl shadow-neonCyan/5">
          <Calendar className="text-neonCyan w-10 h-10" />
        </div>
        <h2 className="text-4xl md:text-5xl font-black mb-6 italic tracking-tight uppercase">Let's Build Something <span className="text-neonCyan">Legendary</span></h2>
        <p className="text-slate-400 text-lg mb-12 max-w-2xl mx-auto">Ready to level up your digital presence? Book a discovery call or send us a message to start the conversation.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-6 bg-white/5 rounded-2xl border border-white/10 text-left">
            <h4 className="font-bold mb-4 flex items-center gap-2"><Check className="text-neonCyan w-5 h-5" /> Free Consultation</h4>
            <p className="text-sm text-slate-500 mb-6">A 30-minute strategy session to discuss your app or testing needs.</p>
            <button className="w-full py-3 bg-neonCyan text-midnight font-bold rounded-xl hover:scale-105 transition-transform">
              Schedule with Calendly
            </button>
          </div>
          <form className="p-6 bg-white/5 rounded-2xl border border-white/10 text-left" onSubmit={e => e.preventDefault()}>
            <h4 className="font-bold mb-4 flex items-center gap-2"><Globe className="text-neonCyan w-5 h-5" /> Quick Message</h4>
            <div className="space-y-3">
              <input type="email" placeholder="Email Address" className="w-full p-3 bg-midnight/50 border border-white/10 rounded-xl text-sm focus:border-neonCyan outline-none transition-colors" />
              <textarea placeholder="Tell us about your app project or testing needs" rows={3} className="w-full p-3 bg-midnight/50 border border-white/10 rounded-xl text-sm focus:border-neonCyan outline-none transition-colors resize-none" />
              <button className="w-full py-3 bg-white/10 hover:bg-white/20 font-bold rounded-xl transition-all">Send Inquiry</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="py-20 border-t border-white/5 bg-midnight overflow-hidden">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-20">
        <div className="lg:col-span-5">
          <a href="#" className="text-3xl font-bold tracking-tighter mb-8 block">Code<span className="text-neonCyan">Weve</span></a>
          <p className="text-slate-500 text-lg max-w-md mb-10 leading-relaxed">
            Specialized engineering studio for mobile apps, SaaS platforms, and Google Play closed testing services. Elevating digital standards globally.
          </p>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.platform}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 glass-card rounded-2xl flex items-center justify-center hover:scale-110 transition-all group border-white/5"
              >
                <link.icon 
                  size={20} 
                  className="text-slate-500 group-hover:text-white transition-colors"
                  style={{ '--hover-clr': link.color } as any}
                />
              </a>
            ))}
          </div>
        </div>
        
        <div className="lg:col-span-2">
          <h4 className="font-bold mb-8 text-[10px] uppercase tracking-[0.2em] text-slate-400">Services</h4>
          <ul className="space-y-4 text-sm text-slate-500">
            <li><a href="#expertise" className="hover:text-neonCyan transition-colors">Closed Testing</a></li>
            <li><a href="#expertise" className="hover:text-neonCyan transition-colors">App Development</a></li>
            <li><a href="#expertise" className="hover:text-neonCyan transition-colors">SaaS Solutions</a></li>
            <li><a href="#expertise" className="hover:text-neonCyan transition-colors">Web Systems</a></li>
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h4 className="font-bold mb-8 text-[10px] uppercase tracking-[0.2em] text-slate-400">Navigation</h4>
          <ul className="space-y-4 text-sm text-slate-500">
            <li><a href="#portfolio" className="hover:text-neonCyan transition-colors">Case Studies</a></li>
            <li><a href="#pricing" className="hover:text-neonCyan transition-colors">Pricing</a></li>
            <li><a href="#store" className="hover:text-neonCyan transition-colors">Marketplace</a></li>
            <li><a href="#booking" className="hover:text-neonCyan transition-colors">Contact</a></li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <div className="glass-card p-8 rounded-3xl border-neonCyan/10">
            <h4 className="font-bold mb-4 text-white uppercase tracking-widest text-xs italic">Newsletter</h4>
            <p className="text-xs text-slate-500 mb-6">Get tech insights and store updates.</p>
            <div className="relative">
              <input type="text" placeholder="Your Email" className="w-full bg-midnight border border-white/10 rounded-xl px-4 py-3 text-xs outline-none focus:border-neonCyan transition-colors" />
              <button className="absolute right-2 top-1.5 w-8 h-8 bg-neonCyan rounded-lg flex items-center justify-center text-midnight"><ArrowRight size={14} /></button>
            </div>
          </div>
        </div>
      </div>

      <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-[10px] font-medium text-slate-600 uppercase tracking-widest">© {new Date().getFullYear()} CodeWeve Studio. Global Operations.</p>
        <div className="flex gap-8 text-[10px] font-black text-slate-800 uppercase tracking-[0.3em]">
            <span>Est. 2024</span>
            <span className="text-neonCyan/20">Elite Standards</span>
            <span>Designed by Weve</span>
        </div>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen selection:bg-neonCyan/30 selection:text-neonCyan">
      <Navbar />
      <FloatingSocials />
      <main>
        <Hero />
        <MarketplaceTicker />
        <ExpertiseTabs />
        <Portfolio />
        <Testimonials />
        <Process />
        <Pricing />
        <Store />
        <Booking />
      </main>
      <Footer />
    </div>
  );
}

const Process = () => (
  <section id="process" className="py-24 bg-midnight">
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-20">
        <h2 className="text-4xl font-bold mb-4 uppercase italic tracking-tighter">Our <span className="text-neonCyan">Method</span></h2>
        <p className="text-slate-400">The roadmap to production-ready applications.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {PROCESS_STEPS.map((step, idx) => (
          <motion.div
            key={step.number}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="group relative p-8 glass-card rounded-[2.5rem] border-white/5 hover:border-neonCyan/30 transition-all"
          >
            <div className="text-4xl mb-6 transform group-hover:scale-110 transition-transform duration-300">{step.icon}</div>
            <span className="text-6xl font-black text-white/[0.03] absolute top-4 right-4 group-hover:text-neonCyan/10 transition-colors">{step.number}</span>
            <h3 className="text-xl font-bold mb-3 relative z-10">{step.title}</h3>
            <p className="text-slate-400 text-sm leading-relaxed relative z-10 group-hover:text-slate-300 transition-colors">{step.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
