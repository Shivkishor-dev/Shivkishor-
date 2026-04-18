/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useSpring, useInView, AnimatePresence } from 'motion/react';
import { 
  Code2, 
  Layout, 
  Smartphone, 
  Zap, 
  Users, 
  MessageSquare, 
  Mail, 
  Phone, 
  MapPin, 
  ArrowRight, 
  CheckCircle2, 
  Star, 
  ExternalLink, 
  Send,
  Github,
  Twitter,
  Linkedin,
  Menu,
  X,
  Globe,
  Dumbbell,
  Plane,
  HeartPulse,
  Building2,
  UtensilsCrossed,
  ArrowUpRight,
  Sparkles,
  Bot
} from 'lucide-react';
import { cn } from './lib/utils';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
      isScrolled ? "bg-[#030712]/80 backdrop-blur-xl border-b border-white/5 py-3" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center shadow-lg shadow-brand-500/20 group-hover:scale-110 transition-transform">
            <span className="text-white font-bold text-xl">S</span>
          </div>
          <span className="text-xl font-display font-bold tracking-tight text-white">Shivkishor</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-sm font-medium text-white/70 hover:text-white transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-500 transition-all group-hover:w-full" />
            </a>
          ))}
          <a 
            href="#contact" 
            className="px-5 py-2.5 rounded-full bg-white text-black text-sm font-semibold hover:bg-brand-500 hover:text-white transition-all transform hover:-translate-y-0.5 active:translate-y-0 shadow-lg shadow-white/5"
          >
            Hire Me
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-[#030712] border-b border-white/5 px-6 py-8 flex flex-col gap-6 md:hidden"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-lg font-medium text-white/70"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#contact" 
              className="w-full py-4 rounded-xl bg-brand-500 text-white text-center font-bold"
              onClick={() => setIsMenuOpen(false)}
            >
              Book Consultation
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-brand-500/20 rounded-full blur-[128px] animate-pulse" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-purple-500/20 rounded-full blur-[128px] animate-pulse delay-1000" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-bold uppercase tracking-widest mb-6">
            <Sparkles className="w-3 h-3" />
            Available for Worldwide Projects
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-display font-extrabold leading-[1.1] mb-6">
            Modern Websites That <span className="text-brand-gradient">Grow Businesses</span>
          </h1>
          
          <p className="text-lg text-white/60 mb-10 leading-relaxed max-w-xl">
            I build fast, premium, mobile-friendly websites for startups, gyms, clinics, travel agencies, local businesses, and global brands.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <a 
              href="#contact" 
              className="group px-8 py-4 rounded-full bg-brand-500 text-white font-bold flex items-center gap-2 hover:bg-brand-600 transition-all shadow-xl shadow-brand-500/25 hover:-translate-y-1"
            >
              Hire Me
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#portfolio" 
              className="px-8 py-4 rounded-full bg-white/5 border border-white/10 text-white font-bold hover:bg-white/10 transition-all backdrop-blur-sm"
            >
              View Projects
            </a>
          </div>

          <div className="mt-12 flex flex-col gap-2">
            <p className="text-sm text-white/40 font-medium font-display italic">Shivkishor Marandi</p>
            <p className="text-xs text-white/30 uppercase tracking-[0.2em]">Freelance Web Developer | UI Designer | Problem Solver</p>
          </div>
        </motion.div>
      </div>
      
      {/* Decorative Gradient Line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  );
};

const SectionHeading = ({ title, subtitle, badge }: { title: string, subtitle?: string, badge?: string }) => (
  <div className="mb-16 text-center max-w-3xl mx-auto px-6">
    {badge && (
      <span className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-brand-400 text-[10px] font-bold uppercase tracking-widest mb-4">
        {badge}
      </span>
    )}
    <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">{title}</h2>
    {subtitle && <p className="text-white/50 text-lg leading-relaxed">{subtitle}</p>}
  </div>
);

const Counter = ({ value, suffix = "" }: { value: number, suffix?: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (inView) {
      let start = 0;
      const end = value;
      const duration = 2000;
      const increment = end / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [inView, value]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const About = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
           whileInView={{ opacity: 1, y: 0 }}
           initial={{ opacity: 0, y: 30 }}
           viewport={{ once: true }}
           className="glass-dark border-white/5 p-12 md:p-20 rounded-[3rem] relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500/10 rounded-full blur-[100px] -mr-32 -mt-32" />
          
          <div className="relative z-10 grid md:grid-cols-5 gap-16 items-center">
            <div className="md:col-span-3">
              <div className="text-left">
                <span className="inline-block px-4 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-[10px] font-bold uppercase tracking-widest mb-6">
                  About Me
                </span>
                <h2 className="text-4xl md:text-6xl font-display font-bold mb-8">Building the <br/> <span className="text-brand-gradient italic">Digital Future</span></h2>
                
                <div className="space-y-6 text-white/60 text-lg leading-relaxed max-w-2xl">
                  <p>
                    I am Shivkishor Marandi, a young freelancer focused on building modern business websites, landing pages, startup products, and digital growth solutions. I help brands stand out online with speed, design, and conversions.
                  </p>
                  <p>
                    In a world where attention is the new currency, a premium website is your most valuable asset. My mission is to provide businesses with the technical edge they need to outpace competition and build lasting trust with their audience.
                  </p>
                </div>
              </div>
            </div>

            <div className="md:col-span-2">
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-8 gap-y-12">
                {[
                  { label: 'Client Satisfaction', value: 100, suffix: '%' },
                  { label: 'Global Projects', value: 50, suffix: '+' },
                  { label: 'Design Precision', value: 100, suffix: '%' },
                  { label: 'Support Rate', value: 24, suffix: '/7' },
                ].map((item) => (
                  <motion.li 
                    key={item.label}
                    whileHover={{ scale: 1.05 }}
                    className="p-6 rounded-2xl bg-white/5 border border-white/10 text-center"
                  >
                    <p className="text-brand-400 font-display font-bold text-3xl mb-1">
                      <Counter value={item.value} suffix={item.suffix} />
                    </p>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold">{item.label}</p>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};


const Services = () => {
  const services = [
    { icon: <Building2 />, title: 'Business Website Design', desc: 'Custom architectural digital identities for established firms.' },
    { icon: <Layout />, title: 'Landing Page Design', desc: 'High-converting pages designed to scale your sales funnel.' },
    { icon: <Dumbbell />, title: 'Gym / Fitness Websites', desc: 'Booking systems and membership portals for fitness hubs.' },
    { icon: <Plane />, title: 'Travel Agency Websites', desc: 'Interactive itineraries and seamless booking experiences.' },
    { icon: <HeartPulse />, title: 'Clinic / Healthcare', desc: 'Professional clinic sites with easy appointment features.' },
    { icon: <Zap />, title: 'Startup MVP Websites', desc: 'Quick-to-market products that look and feel ready for Series A.' },
    { icon: <Sparkles />, title: 'Redesign Existing Website', desc: 'Complete modern overhaul for your aging digital presence.' },
    { icon: <Smartphone />, title: 'Mobile Optimization', desc: 'Ensuring your brand looks stunning on every single screen.' },
    { icon: <Bot />, title: 'AI Implementation', desc: 'Integrating smart chatbots and AI features for business growth.' },
  ];

  return (
    <section id="services" className="py-24 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading 
          badge="Expertise"
          title="Specialized Services" 
          subtitle="Tailored digital solutions designed to solve specific business challenges and drive measurable results."
        />
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 20 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-8 rounded-3xl glass border-white/5 hover:border-brand-500/30 transition-all hover:bg-white/10 group cursor-default"
            >
              <div className="w-14 h-14 rounded-2xl bg-brand-500/10 flex items-center justify-center text-brand-400 mb-6 group-hover:scale-110 group-hover:bg-brand-500 group-hover:text-white transition-all duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold font-display mb-3 group-hover:text-brand-400 transition-colors">{service.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <button className="px-8 py-4 rounded-full bg-white text-black font-bold hover:bg-brand-500 hover:text-white transition-all transform hover:-translate-y-1">
            Get Quote in 10 Minutes
          </button>
        </div>
      </div>
    </section>
  );
};

const Portfolio = () => {
  const projects = [
    { title: 'Addiction Gym Website', desc: 'Premium fitness hub with member portal and training logs.', tag: 'Fitness', img: 'https://picsum.photos/seed/gym/600/400' },
    { title: 'Akhada Fitness Centre', desc: 'Traditional meets modern app for workout tracking.', tag: 'Fitness', img: 'https://picsum.photos/seed/akhada/600/400' },
    { title: 'Anmol Travel Website', desc: 'Luxury travel booking platform with real-time API.', tag: 'Travel', img: 'https://picsum.photos/seed/travel/600/400' },
    { title: 'Dental Clinic Website', desc: 'Clean, professional site for healthcare specialists.', tag: 'Healthcare', img: 'https://picsum.photos/seed/clinic/600/400' },
    { title: 'Real Estate Landing Page', desc: 'High-end property showcase with virtual tour integration.', tag: 'Real Estate', img: 'https://picsum.photos/seed/real/600/400' },
    { title: 'Restaurant Booking', desc: 'Table reservation system with digital menu management.', tag: 'Food', img: 'https://picsum.photos/seed/food/600/400' },
  ];

  return (
    <section id="portfolio" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading 
          badge="Latest Work"
          title="Digital Showpieces" 
          subtitle="Explore some of the high-performance digital products I've built for ambitious businesses."
        />
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              whileInView={{ opacity: 1, scale: 1 }}
              initial={{ opacity: 0, scale: 0.95 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group relative rounded-3xl overflow-hidden border border-white/5 bg-white/5"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img 
                  src={project.img} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                  <button className="p-3 rounded-full bg-white text-black hover:bg-brand-500 hover:text-white transition-all transform hover:-translate-y-1">
                    <ExternalLink className="w-5 h-5" />
                  </button>
                  <button className="p-3 rounded-full bg-white/10 backdrop-blur-md text-white border border-white/20 hover:bg-white/20 transition-all transform hover:-translate-y-1">
                    <Github className="w-5 h-5" />
                  </button>
                </div>
              </div>
              
              <div className="p-8">
                <span className="inline-block px-3 py-1 rounded-full bg-brand-500/10 text-brand-400 text-[10px] font-bold uppercase tracking-wider mb-4 border border-brand-500/20">
                  {project.tag}
                </span>
                <h3 className="text-xl font-bold font-display mb-2 group-hover:text-brand-400 transition-colors">{project.title}</h3>
                <p className="text-white/50 text-sm mb-6 leading-relaxed">{project.desc}</p>
                <div className="flex items-center gap-4">
                  <a href="#" className="text-white text-sm font-bold flex items-center gap-1 group/btn">
                    Live Demo <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                  </a>
                  <a href="#" className="text-white/40 hover:text-white text-sm font-bold transition-colors">
                    Case Study
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WhyChooseMe = () => {
  const points = [
    { title: 'Fast Delivery', desc: 'Get your MVP or business site live in record time without compromising quality.' },
    { title: 'Premium Design', desc: 'I prioritize aesthetics that match your brand value and attract premium clients.' },
    { title: 'SEO Ready', desc: 'Optimized from day one to ensure your business gets found by the right people.' },
    { title: 'Affordable Pricing', desc: 'High-end agency quality at freelance rates that startups and SMBs can afford.' },
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-brand-500/5 blur-[120px]" />
      
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative z-10">
        <div>
          <SectionHeading 
            badge="The Edge"
            title="Strategic Website Engineering" 
          />
          <div className="grid gap-8">
            {points.map((point, idx) => (
              <motion.div 
                key={idx}
                whileInView={{ opacity: 1, x: 0 }}
                initial={{ opacity: 0, x: -20 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex gap-6"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-brand-400">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-bold font-display mb-1">{point.title}</h4>
                  <p className="text-white/50 leading-relaxed italic">{point.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        
        <motion.div
          whileInView={{ opacity: 1, scale: 1 }}
          initial={{ opacity: 0, scale: 0.9 }}
          viewport={{ once: true }}
          className="relative pt-10 px-10"
        >
          <div className="p-12 glass rounded-[3rem] border-white/10 text-center relative z-20">
            <p className="text-brand-400 font-bold uppercase tracking-[0.3em] mb-6 text-xs">Direct Support</p>
            <h3 className="text-3xl font-display font-bold mb-8 italic text-brand-gradient">International Client Ready</h3>
            <p className="text-lg text-white/60 mb-10">
              I communicate directly and efficiently, understanding the nuances of global business culture and time zones.
            </p>
            <div className="flex flex-col gap-4">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-4">
                <Globe className="w-6 h-6 text-brand-400" />
                <span className="font-semibold italic">Worldwide Availability</span>
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-4">
                <MessageSquare className="w-6 h-6 text-brand-400" />
                <span className="font-semibold italic">English Fluency</span>
              </div>
            </div>
          </div>
          
          {/* Decorative Rings */}
          <div className="absolute top-0 right-0 w-full h-full border border-brand-500/20 rounded-[3rem] -rotate-3 z-10" />
          <div className="absolute top-0 right-0 w-full h-full border border-brand-500/10 rounded-[3rem] rotate-3 z-0" />
        </motion.div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    { name: 'John Doe', role: 'SaaS Founder', content: 'Shiv delivered our MVP in just 2 weeks. The UI is stunning and investors were impressed. Absolute professional!' },
    { name: 'Sarah Miller', role: 'Real Estate Agent', content: 'My landing page conversions jumped by 40% after the redesign. Shiv understands the balance between art and business.' },
    { name: 'Rajesh Kumar', role: 'Gym Owner', content: 'The booking system Shiv built for Akhada Centre is flawless. Our members love the mobile interface. Highly recommended!' },
  ];

  return (
    <section className="py-24 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading 
          badge="Success Stories"
          title="What Clients Say" 
          subtitle="Real feedback from businesses that transformed their digital presence."
        />
        
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <motion.div
              key={idx}
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 20 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-10 rounded-[2rem] glass-dark border-white/5 relative flex flex-col justify-between"
            >
              <div className="absolute -top-4 left-10 p-3 rounded-2xl bg-brand-500 text-white shadow-xl shadow-brand-500/20">
                <MessageSquare className="w-6 h-6" />
              </div>
              <p className="text-lg italic text-white/80 mb-8 leading-relaxed">"{review.content}"</p>
              <div className="flex items-center gap-4 pt-6 border-t border-white/5">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center font-bold">
                  {review.name[0]}
                </div>
                <div>
                  <p className="font-bold text-white italic">{review.name}</p>
                  <p className="text-xs text-white/40 uppercase tracking-widest">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Pricing = () => {
  const tiers = [
    { name: 'Starter', price: '₹5,999', features: ['Landing Page', 'Mobile Responsive', 'SEO Optimization', '7-Day Delivery', '1 Month Support'] },
    { name: 'Business', price: '₹10,499', features: ['Full Website (5-8 Pages)', 'Advanced UI/UX', 'CMS Integration', '15-Day Delivery', '3 Months Support', 'Speed Optimization'], popular: true },
    { name: 'Premium', price: '₹20,499+', features: ['Custom Web App', 'AI Integration', 'E-commerce Ready', 'Priority Support', 'Hosting Setup', 'Lifetime Updates'] },
  ];

  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading 
          badge="Investment"
          title="Simple, Transparent Pricing" 
          subtitle="Choose the perfect package for your business growth."
        />
        
        <div className="grid md:grid-cols-3 gap-8">
          {tiers.map((tier, idx) => (
            <motion.div
              key={idx}
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 20 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={cn(
                "p-10 rounded-[2.5rem] border flex flex-col h-full",
                tier.popular ? "glass bg-brand-500/5 border-brand-500/30 scale-105 shadow-2xl shadow-brand-500/10" : "glass-dark border-white/5"
              )}
            >
              {tier.popular && (
                <span className="self-start px-3 py-1 rounded-full bg-brand-500 text-white text-[10px] font-bold uppercase tracking-widest mb-6">
                  Most Popular
                </span>
              )}
              <h3 className="text-2xl font-display font-bold mb-2">{tier.name}</h3>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-4xl font-bold font-display">{tier.price}</span>
                {tier.name !== 'Premium' && <span className="text-white/40">/project</span>}
              </div>
              
              <ul className="space-y-4 mb-10 flex-grow">
                {tier.features.map((feature, fidx) => (
                  <li key={fidx} className="flex items-center gap-3 text-white/60 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-brand-400 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              
              <button className={cn(
                "w-full py-4 rounded-2xl font-bold transition-all transform hover:-translate-y-1 active:translate-y-0 shadow-lg",
                tier.popular ? "bg-brand-500 text-white shadow-brand-500/20" : "bg-white/5 border border-white/10 text-white hover:bg-white/10"
              )}>
                Choose Plan
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            whileInView={{ opacity: 1, x: 0 }}
            initial={{ opacity: 0, x: -50 }}
            viewport={{ once: true }}
          >
            <SectionHeading 
              badge="Connect"
              title="Let's Build Something Extraordinary" 
            />
            <div className="space-y-8 mt-12">
              {[
                { icon: <Mail />, label: 'Email Me', value: 'broms7009@gmail.com' },
                { icon: <MessageSquare />, label: 'WhatsApp', value: '+91 9304589601' },
                { icon: <Phone />, label: 'Call Anytime', value: '+91 9304589601' },
                { icon: <MapPin />, label: 'Location', value: 'Jharkhand, India (Worldwide)' },
              ].map((item, idx) => (
                <div key={idx} className="flex gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/40 group-hover:bg-brand-500 group-hover:text-white transition-all transform group-hover:rotate-6">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-white/30 mb-1">{item.label}</p>
                    <p className="text-lg font-medium text-white group-hover:text-brand-400 transition-colors uppercase italic tracking-tighter">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            whileInView={{ opacity: 1, x: 0 }}
            initial={{ opacity: 0, x: 50 }}
            viewport={{ once: true }}
            className="p-10 glass rounded-[2.5rem] border-white/10 shadow-2xl relative"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold text-white/40 tracking-[0.2em] ml-2">Full Name</label>
                  <input className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-brand-500 transition-colors" placeholder="John Wick" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold text-white/40 tracking-[0.2em] ml-2">Email Address</label>
                  <input className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-brand-500 transition-colors" placeholder="john@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold text-white/40 tracking-[0.2em] ml-2">Service Needed</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-brand-500 transition-colors appearance-none">
                  <option className="bg-[#030712]">Business Website</option>
                  <option className="bg-[#030712]">Landing Page</option>
                  <option className="bg-[#030712]">E-commerce</option>
                  <option className="bg-[#030712]">Other</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold text-white/40 tracking-[0.2em] ml-2">Your Message</label>
                <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-brand-500 transition-colors" placeholder="Tell me about your vision..." />
              </div>
              <button className="w-full py-5 rounded-2xl bg-brand-500 text-white font-bold text-lg flex items-center justify-center gap-2 hover:bg-brand-600 transition-all transform hover:-translate-y-1 shadow-xl shadow-brand-500/20">
                Send Message <Send className="w-5 h-5" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-16 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center">
            <span className="text-white font-bold">S</span>
          </div>
          <span className="text-lg font-display font-bold italic tracking-tighter">Shivkishor Marandi</span>
        </div>
        
        <div className="flex justify-center gap-8 mb-10">
          <a href="#" className="p-3 rounded-xl bg-white/5 text-white/40 hover:text-white hover:bg-brand-500 transition-all transform hover:-translate-y-1">
            <Linkedin className="w-5 h-5" />
          </a>
          <a href="#" className="p-3 rounded-xl bg-white/5 text-white/40 hover:text-white hover:bg-brand-500 transition-all transform hover:-translate-y-1">
            <Twitter className="w-5 h-5" />
          </a>
          <a href="#" className="p-3 rounded-xl bg-white/5 text-white/40 hover:text-white hover:bg-brand-500 transition-all transform hover:-translate-y-1">
            <Github className="w-5 h-5" />
          </a>
        </div>
        
        <p className="text-white/30 text-sm italic mb-2">Available for freelance projects worldwide.</p>
        <p className="text-white/20 text-xs uppercase tracking-widest">Shivkishor Marandi © 2026. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

const FloatingActions = () => {
  return (
    <div className="fixed bottom-8 right-8 z-[100] flex flex-col gap-4">
      <motion.a
        href="#"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="w-14 h-14 rounded-full glass border-white/10 flex items-center justify-center text-white/60 hover:text-white shadow-2xl"
        onClick={(e) => {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      >
        <Layout className="rotate-180" />
      </motion.a>
      <motion.a
        href="https://wa.me/919304589601"
        target="_blank"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="w-14 h-14 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-2xl shadow-emerald-500/40 relative group"
      >
        <MessageSquare className="fill-white/10" />
        <span className="absolute right-full mr-4 px-3 py-1 rounded-lg bg-[#030712] border border-white/10 text-[10px] font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Chat on WhatsApp</span>
      </motion.a>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="font-sans">
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-brand-500 z-[60] origin-left" 
        style={{ scaleX }} 
      />
      
      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Services />
        
        {/* Trusted By Section */}
        <section className="py-12 border-y border-white/5 bg-white/[0.01]">
          <div className="max-w-7xl mx-auto px-6 overflow-hidden">
            <div className="flex items-center justify-center gap-12 whitespace-nowrap animate-marquee">
              <span className="text-white/20 font-display font-bold uppercase tracking-[0.5em] text-sm">Trusted By Growing Businesses</span>
              <span className="text-white/20 font-display font-bold uppercase tracking-[0.5em] text-sm">•</span>
              <span className="text-white/20 font-display font-bold uppercase tracking-[0.5em] text-sm">Trusted By Growing Businesses</span>
              <span className="text-white/20 font-display font-bold uppercase tracking-[0.5em] text-sm">•</span>
              <span className="text-white/20 font-display font-bold uppercase tracking-[0.5em] text-sm">Trusted By Growing Businesses</span>
            </div>
          </div>
        </section>

        <Portfolio />
        <WhyChooseMe />
        <Testimonials />
        <Pricing />
        
        {/* CTABanner */}
        <section className="py-24 px-6">
          <motion.div 
             whileInView={{ scale: 1 }}
             initial={{ scale: 0.95 }}
             viewport={{ once: true }}
             className="max-w-5xl mx-auto p-16 rounded-[4rem] bg-gradient-to-br from-brand-600 to-indigo-700 text-center relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-[80px] -mr-32 -mt-32" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full blur-[80px] -ml-32 -mb-32" />
            
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-8 relative z-10 italic">Ready to transform your <br/> digital presence?</h2>
            <p className="text-white/80 text-xl mb-12 relative z-10 italic">Book a free consultation today and let's discuss your growth strategy.</p>
            
            <div className="flex flex-wrap justify-center gap-6 relative z-10">
              <a 
                href="#contact"
                className="px-10 py-5 rounded-2xl bg-white text-black font-bold text-lg hover:bg-black hover:text-white transition-all transform hover:-translate-y-1 flex items-center justify-center"
              >
                Book Free Consultation
              </a>
              <a 
                href="https://wa.me/919304589601"
                target="_blank"
                className="px-10 py-5 rounded-2xl bg-black/20 backdrop-blur-md border border-white/20 text-white font-bold text-lg hover:bg-black/40 transition-all transform hover:-translate-y-1 flex items-center justify-center"
              >
                WhatsApp Me
              </a>
            </div>
          </motion.div>
        </section>

        <Contact />
      </main>
      
      <Footer />
      <FloatingActions />
      
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </div>
  );
}


