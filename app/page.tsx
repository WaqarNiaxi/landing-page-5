"use client";

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { 
  FiPlay, FiLayers, FiShield, FiTarget, FiActivity, 
  FiChevronRight, FiCheckCircle, FiGlobe, FiCommand 
} from 'react-icons/fi';
import { 
  RiVipCrownFill, RiTeamFill, RiRocket2Fill, 
  RiShieldFlashLine, RiCustomerService2Fill 
} from 'react-icons/ri';

// --- TYPES ---
interface Stat {
  label: string;
  value: string;
  icon: React.ReactNode;
}

interface FeatureItem {
  title: string;
  desc: string;
}

// --- DATA ---
const stats: Stat[] = [
  { label: "Games", value: "3,000+", icon: <FiPlay /> },
  { label: "Providers", value: "50+", icon: <FiLayers /> },
  { label: "Deployments", value: "20+", icon: <RiRocket2Fill /> },
  { label: "Years Exp.", value: "13+", icon: <FiActivity /> },
  { label: "Professionals", value: "600+", icon: <RiTeamFill /> },
];

const partners = [
  { name: "bitpunter", logo: "/images/partners/bitpunter.svg" },
  { name: "coupa", logo: "/images/partners/coupa.svg" },
  { name: "SF Casino", logo: "/images/partners/sf-casino.png" },
  { name: "Wpp Energy", logo: "/images/partners/wpp.png" },
  { name: "nairabet", logo: "/images/partners/nairabet.png" },
];

// --- COMPONENTS ---

export default function CommandLanding() {
  return (
    <div className="bg-bg-color text-dark selection:bg-primary selection:text-white">
      
      {/* 1. TOP NAV - COMMAND STYLE */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-7xl z-50 bg-white/70 backdrop-blur-2xl border border-primary/10 rounded-2xl px-8 h-20 flex items-center justify-between shadow-2xl shadow-primary/5">
        <div className="flex items-center gap-3">
          <FiCommand className="text-primary text-2xl animate-spin-slow" />
          <span className="font-black text-xl tracking-tighter uppercase">Gamma<span className="text-primary">Sweep</span></span>
        </div>
        <div className="hidden lg:flex gap-10 text-[10px] font-black uppercase tracking-[0.2em] opacity-60">
          {['About', 'Services', 'Features', 'Blog', 'Contact'].map(link => (
            <a key={link} href="#" className="hover:text-primary transition-all">{link}</a>
          ))}
        </div>
        <button className="bg-primary text-white px-6 py-3 rounded-xl font-black text-[11px] uppercase tracking-widest hover:bg-secondary transition-all">
          Contact Us
        </button>
      </nav>

      {/* 2. HUD HERO SECTION */}
      <section className="pt-48 pb-24 px-6 relative overflow-hidden">
        {/* Background Tech Grid */}
        <div className="absolute inset-0 bg-[radial-gradient(#485BFF_1px,transparent_1px)] [background-size:40px_40px] opacity-[0.03] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-primary font-black text-xs uppercase tracking-[0.5em] mb-6 block">B2B Turnkey Infrastructure</span>
            <h1 className="text-5xl md:text-8xl font-black mb-10 leading-[0.95] tracking-tighter">
              SURPASS <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">EXTRAORDINARY</span> <br />
              CASINO EXPERIENCES.
            </h1>
            <p className="max-w-2xl mx-auto text-lg font-medium opacity-60 mb-12">
              Revolutionise no-money casino experiences and unlock next level performance with our unmatched and advanced features.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <button className="bg-dark text-white px-12 py-5 rounded-2xl font-black uppercase text-xs tracking-widest shadow-2xl hover:bg-primary transition-all">
                Book Demo
              </button>
              <div className="flex items-center gap-3 p-1 pr-6 bg-white border border-primary/10 rounded-2xl">
                <div className="bg-accent/20 p-4 rounded-xl text-accent"><FiPlay fill="currentColor" /></div>
                <span className="text-xs font-black uppercase tracking-widest">Watch Intelligence</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. CORE ANALYTICS (STATS) */}
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-4">
          {stats.map((stat, i) => (
            <motion.div 
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-8 rounded-[32px] border border-primary/5 text-center group hover:bg-primary hover:text-white transition-all duration-500"
            >
              <div className="text-2xl mb-4 flex justify-center text-primary group-hover:text-white transition-colors">{stat.icon}</div>
              <h3 className="text-3xl font-black mb-1">{stat.value}</h3>
              <p className="text-[10px] font-bold uppercase tracking-widest opacity-40 group-hover:opacity-100">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. ABOUT & VISIONARY LEADER */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="absolute -top-10 -left-10 text-[160px] font-black text-primary/5 select-none uppercase">Gamma</div>
            <h2 className="text-primary font-black text-xs uppercase tracking-[0.5em] mb-6">About Us</h2>
            <h3 className="text-4xl md:text-5xl font-black uppercase mb-8 leading-tight">
              We are #1 Sweepstakes <br /> Software Provider
            </h3>
            <p className="text-lg font-medium opacity-60 leading-relaxed mb-12">
              Transforming no-money social casino experiences. Trevor believes in fostering a culture of innovation and excellence, leading our mission to empower customers with world-class solutions.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div className="p-8 bg-primary rounded-[40px] text-white">
                <FiTarget className="text-3xl mb-6 text-accent" />
                <h4 className="font-black uppercase text-xs tracking-widest mb-4">Our Mission</h4>
                <p className="text-xs font-bold leading-relaxed opacity-80">Empowering businesses with versatile, scalable, and high-performing no-money software.</p>
              </div>
              <div className="p-8 bg-dark rounded-[40px] text-white">
                <FiGlobe className="text-3xl mb-6 text-primary" />
                <h4 className="font-black uppercase text-xs tracking-widest mb-4">Our Vision</h4>
                <p className="text-xs font-bold leading-relaxed opacity-80">Revolutionising casinos through technological advancements and global player appeal.</p>
              </div>
            </div>
          </div>
          <div className="relative group">
            <div className="relative rounded-[60px] overflow-hidden border-8 border-white shadow-3xl aspect-[4/5] bg-dust">
              <div className="absolute inset-0 bg-gradient-to-t from-dark/80 to-transparent" />
              <div className="absolute bottom-12 left-12 text-white">
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-accent mb-2">Visionary Leader</p>
                <h4 className="text-4xl font-black uppercase">Trevor</h4>
              </div>
            </div>
            {/* HUD Floating Tag */}
            <div className="absolute top-12 -right-6 bg-white p-6 rounded-2xl shadow-2xl border border-primary/5 max-w-[180px]">
              <div className="flex items-center gap-2 mb-2 text-primary font-black text-xs">
                <FiCheckCircle /> VERIFIED
              </div>
              <p className="text-[10px] font-bold opacity-50">SHAPING THE FUTURE TOGETHER</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. DENSE FEATURES - THE HUB */}
      <section className="py-32 bg-dark text-white rounded-[80px] mx-4 md:mx-10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-24">
            <h2 className="text-accent font-black text-xs uppercase tracking-[0.5em] mb-6">Effortless Management</h2>
            <h3 className="text-4xl md:text-6xl font-black uppercase mb-12">THAT’S NOT ALL. <br /> MORE INTELLIGENCE.</h3>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureModule title="Admin Dashboards" desc="Manage parameters like login data, transactions, and customer info effortlessly." icon={<FiLayers />} />
            <FeatureModule title="Anti-fraud Systems" desc="Set rules, track violations and take quick actions to secure your platform." icon={<RiShieldFlashLine />} />
            <FeatureModule title="Staff Management" desc="Add or remove staff and assign permissions with seamless management tools." icon={<RiTeamFill />} />
            <FeatureModule title="Coin Packages" desc="Manage your coin tiers, set status, and update marketing bundles." icon={<FiLayers />} />
            <FeatureModule title="KYC Module" desc="Integrated identity verification tailored to jurisdictional requirements." icon={<FiShield />} />
            <FeatureModule title="CRM & Support" desc="Advanced customer relationship tools for post-launch growth support." icon={<RiCustomerService2Fill />} />
          </div>
        </div>
      </section>

      {/* 6. PARTNERS MARQUEE */}
      <div className="py-24 overflow-hidden border-b border-primary/5">
        <p className="text-center text-[10px] font-black uppercase tracking-[0.5em] opacity-30 mb-16">Certified Excellence & Partners</p>
        <div className="flex animate-marquee whitespace-nowrap gap-24">
          {[...partners, ...partners].map((p, i) => (
            <div key={i} className="flex items-center gap-12 grayscale opacity-40 hover:grayscale-0 transition-all">
              <span className="text-2xl font-black tracking-tighter uppercase">{p.name}</span>
              <div className="h-1 w-12 bg-primary/20 rounded-full" />
            </div>
          ))}
        </div>
      </div>

      {/* 7. FAQ & SERVICE AREA */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-24">
          <div className="lg:col-span-4">
            <h2 className="text-4xl font-black uppercase mb-8">Service <br /> Locations</h2>
            <div className="space-y-4">
              {["Washington", "Illinois", "New Jersey", "California", "Virginia", "North Carolina"].map(area => (
                <div key={area} className="flex items-center justify-between py-4 border-b border-primary/10 group cursor-pointer">
                  <span className="font-bold opacity-60 group-hover:opacity-100 group-hover:text-primary transition-all">{area}</span>
                  <FiChevronRight className="group-hover:translate-x-2 transition-transform" />
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-8">
             <h2 className="text-4xl font-black uppercase mb-12">Frequent Enquiries</h2>
             <div className="space-y-6">
                <FAQItem q="How long does deployment take?" a="The GammaSweep platform is ready-to-launch. This means it takes only a few weeks to launch the complete solution from setup to launch." />
                <FAQItem q="Can we customize our branding?" a="Yes, GammaSweep supports UI customizations, brand identity moulding, and 3rd party integrations to fit your business needs." />
                <FAQItem q="Can you offer specific payment gateways?" a="Yes, customers can choose payment gateways of their choice and we seamlessly integrate them into the platform." />
             </div>
          </div>
        </div>
      </section>

      {/* 8. FOOTER - DATA FOOTPRINT */}
      <footer className="bg-white border-t border-primary/5 pt-32 pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row justify-between items-start gap-20 mb-32">
            <div className="lg:w-1/3">
              <div className="text-3xl font-black tracking-tighter uppercase mb-8">GAMMA<span className="text-primary">SWEEP</span></div>
              <p className="text-sm font-medium opacity-50 leading-relaxed mb-8">
                Sweepstakes Casino Success Is Just 2 Steps Away. Share your vision — we'll handle the rest, from launch to post-launch growth support.
              </p>
              <div className="flex gap-6 text-xl">
                <FiPlay /> <FiGlobe /> <RiShieldFlashLine />
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-16">
              <div>
                <h5 className="font-black text-[10px] uppercase tracking-widest mb-6 opacity-40">Company</h5>
                <ul className="text-xs font-bold space-y-4">
                  <li>About Us</li>
                  <li>Careers</li>
                  <li>Blog</li>
                  <li>Events</li>
                </ul>
              </div>
              <div>
                <h5 className="font-black text-[10px] uppercase tracking-widest mb-6 opacity-40">Technical</h5>
                <ul className="text-xs font-bold space-y-4">
                  <li>Features</li>
                  <li>Anti-Fraud</li>
                  <li>Certifications</li>
                  <li>KYC Module</li>
                </ul>
              </div>
              <div>
                <h5 className="font-black text-[10px] uppercase tracking-widest mb-6 opacity-40">Locations</h5>
                <div className="text-[10px] font-bold opacity-50 space-y-4 leading-relaxed">
                  <p>USA: Las Vegas, NV 89103</p>
                  <p>Latvia: Rīga, LV-1013</p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-12 border-t border-primary/5">
             <p className="text-[9px] font-black uppercase tracking-[0.4em] opacity-30">© 2025 GammaSweep - All Rights Reserved</p>
             <div className="flex gap-8 text-[9px] font-black uppercase tracking-widest opacity-40">
                <span>Facebook</span> <span>Twitter</span> <span>LinkedIn</span>
             </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// --- SUB-COMPONENTS ---

function FeatureModule({ title, desc, icon }: { title: string, desc: string, icon: any }) {
  return (
    <div className="p-10 rounded-[40px] bg-white/5 border border-white/10 hover:bg-white/10 transition-all group">
      <div className="text-accent text-3xl mb-8 group-hover:scale-110 transition-transform">{icon}</div>
      <h4 className="text-xl font-black uppercase mb-4 tracking-tighter">{title}</h4>
      <p className="text-sm font-medium opacity-40 leading-relaxed">{desc}</p>
    </div>
  );
}

function FAQItem({ q, a }: { q: string, a: string }) {
  return (
    <div className="p-8 rounded-[32px] bg-bg-color border border-primary/5 hover:border-primary/20 transition-all">
      <h4 className="font-black uppercase text-sm mb-4 tracking-tight">{q}</h4>
      <p className="text-xs font-bold opacity-40 leading-relaxed">{a}</p>
    </div>
  );
}