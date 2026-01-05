"use client";

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { 
  FiPlay, FiLayers, FiShield, FiTarget, FiActivity, 
  FiChevronRight, FiCheckCircle, FiGlobe, FiCommand, 
  FiArrowRight,
  FiEye,
   FiCpu, FiZap 
} from 'react-icons/fi';
import { 
  RiVipCrownFill, RiTeamFill, RiRocket2Fill, 
  RiShieldFlashLine, RiCustomerService2Fill, 
  RiDoubleQuotesL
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
  { name: "alea", image: "/partners/alea.webp" },
  { name: "geocomply", image: "/partners/geocomply.png" },
  { name: "AWS", image: "/partners/aws.png" },
  { name: "chargebacks911", image: "/partners/chargebacks911.svg" },
  { name: "customerio", image: "/partners/customerio.svg" },
  { name: "Finix", image: "/partners/Finix.png" },
  { name: "hacksaw", image: "/partners/hacksaw.png" },
];

// --- COMPONENTS ---

export default function CommandLanding() {
  return (
    <div className="bg-bg-color text-dark selection:bg-primary selection:text-white">
      
      {/* 1. TOP NAV - COMMAND STYLE */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-7xl z-50 bg-white/70 backdrop-blur-2xl border border-primary/10 rounded-2xl px-8 h-20 flex items-center justify-between shadow-2xl shadow-primary/5">
        <div className="flex items-center gap-3">
          <Image
              src="/logo.svg"
              alt={`logo`}
              width={200}
              height={100}
              className="object-contain"
              sizes="(max-width: 768px) 128px, 160px"
            />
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
     <section className="relative pt-48 pb-32 px-6 overflow-hidden bg-bg-color">
      
      {/* 1. KINETIC BACKGROUND INFRASTRUCTURE */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Animated Tech Ring */}
        <motion.div as="div"
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-primary/5 rounded-full"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 bg-accent rounded-full shadow-[0_0_15px_#15F5BA]" />
        </motion.div>
        
        {/* Technical Grid Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#485BFF_1px,transparent_1px),linear-gradient(to_bottom,#485BFF_1px,transparent_1px)] bg-[size:60px_60px] opacity-[0.02]" />
        
        {/* Radiant Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,transparent_0%,#F0F3FF_70%)] z-10" />
      </div>

      <div className="max-w-7xl mx-auto relative z-20">
        <div className="text-center">
          
          {/* 2. SYSTEM STATUS TAGS (FLOATING) */}
          <div className="flex justify-center gap-4 mb-10">
            <motion.div as="div"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="px-4 py-1.5 rounded-full border border-primary/10 bg-white shadow-sm flex items-center gap-2"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              <span className="text-[9px] font-black uppercase tracking-[0.2em] text-primary">B2B Turnkey Infrastructure</span>
            </motion.div>
            <motion.div as="div"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="px-4 py-1.5 rounded-full border border-primary/10 bg-white shadow-sm flex items-center gap-2"
            >
              <FiShield className="text-accent text-[10px]" />
              <span className="text-[9px] font-black uppercase tracking-[0.2em] text-dark/40">v4.0 Alpha System</span>
            </motion.div>
          </div>

          {/* 3. THE MAIN COMMAND HEADLINE */}
          <motion.div as="div"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative inline-block"
          >
            {/* The Scanner Line Animation */}
           <motion.div as="div"
              animate={{ top: ["0%", "100%", "0%"] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="absolute left-0 right-0 h-[2px] bg-accent/30 z-30 blur-sm pointer-events-none"
            />

            <h1 className="text-6xl md:text-[100px] font-black leading-[0.85] tracking-tighter mb-12">
              SURPASS <br />
              <span className="relative">
                EXTRAORDINARY
                <svg className="absolute -bottom-4 left-0 w-full h-4 text-accent/20" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 25 0, 50 5 T 100 5" fill="none" stroke="currentColor" strokeWidth="2" />
                </svg>
              </span> <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-primary animate-gradient">
                NO-MONEY CASINO
              </span>
            </h1>
          </motion.div>

          {/* 4. DATA-MODULE DESCRIPTION */}
          <motion.div as="div"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center mb-16"
          >
            <div className="md:col-span-3 hidden md:flex flex-col items-end gap-2 text-right opacity-30">
              <FiCpu size={24} />
              <p className="text-[8px] font-black uppercase tracking-widest leading-tight">Neural <br /> Distribution</p>
            </div>
            
            <div className="md:col-span-6">
              <p className="text-lg font-bold opacity-60 leading-relaxed">
                Revolutionise no-money casino experiences and unlock next level performance 
                with our unmatched and <span className="text-dark underline decoration-accent decoration-4">advanced features</span>.
              </p>
            </div>

            <div className="md:col-span-3 hidden md:flex flex-col items-start gap-2 text-left opacity-30">
              <FiZap size={24} className="text-accent" />
              <p className="text-[8px] font-black uppercase tracking-widest leading-tight">Instant <br /> Deployment</p>
            </div>
          </motion.div>

          {/* 5. CALL TO ACTION MODULES */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
            <button className="relative group overflow-hidden bg-dark text-white px-14 py-6 rounded-[24px] font-black uppercase text-xs tracking-[0.3em] shadow-2xl transition-all hover:scale-105 active:scale-95">
              <span className="relative z-10">Book Protocol Demo</span>
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </button>

            <button className="flex items-center gap-4 group p-2 pr-8 bg-white/50 backdrop-blur-md border border-primary/10 rounded-full hover:bg-white transition-all">
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white shadow-lg shadow-primary/20 group-hover:rotate-[360deg] transition-transform duration-700">
                <FiPlay fill="currentColor" size={14} />
              </div>
              <div className="text-left">
                <p className="text-[9px] font-black opacity-40 uppercase tracking-widest">System Preview</p>
                <p className="text-[11px] font-black uppercase tracking-widest">Watch Intelligence</p>
              </div>
            </button>
          </div>

          {/* 6. BOTTOM HUD DETAIL */}
          <div className="mt-24 flex justify-center gap-16 opacity-20">
            <div className="flex items-center gap-3">
              <FiActivity className="text-primary" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em]">Status: Ready</span>
            </div>
            <div className="flex items-center gap-3">
              <FiCpu className="text-primary" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em]">Core: Gamma-v4</span>
            </div>
          </div>

        </div>
      </div>
    </section>

      {/* 3. CORE ANALYTICS (STATS) */}
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-4">
          {stats.map((stat, i) => (
            <motion.div as="div"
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
       <section className="py-32 bg-bg-color overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Tier 1: The High-Level Identity */}
        <div className="relative mb-24">
          <motion.div as="div"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="flex flex-col md:flex-row md:items-end gap-8"
          >
            <div className="relative">
              <span className="text-primary font-black text-6xl opacity-10 absolute -top-12 -left-4 select-none">01</span>
              <h2 className="text-primary font-black text-xs uppercase tracking-[0.6em] mb-4">Infrastructure Intelligence</h2>
              <h3 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-[0.9]">
                WE ARE #1 <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">SWEEPSTAKES</span> <br />
                PROVIDER.
              </h3>
            </div>
            <div className="md:max-w-xs pb-2">
              <p className="text-sm font-bold opacity-50 border-l-2 border-accent pl-6 leading-relaxed">
                Transforming no-money social casino experiences through certified engineering and visionary leadership.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Tier 2: The Core Protocols (Mission & Vision) */}
        <div className="grid md:grid-cols-2 gap-6 mb-24">
          {/* Mission Card */}
          <motion.div as="div"
            whileHover={{ y: -5 }}
            className="bg-white p-10 rounded-[40px] border border-primary/5 shadow-xl shadow-primary/5 relative group"
          >
            <div className="absolute top-8 right-10 text-primary/10 group-hover:text-primary/20 transition-colors">
              <FiTarget size={80} />
            </div>
            <div className="flex items-center gap-3 mb-8">
              <span className="w-10 h-[1px] bg-primary" />
              <span className="text-[10px] font-black uppercase tracking-widest text-primary">[ PROTOCOL_MISSION ]</span>
            </div>
            <h4 className="text-2xl font-black uppercase mb-6">Our Mission</h4>
            <p className="text-sm font-medium opacity-60 leading-loose">
              Dedicated to empowering small and large businesses by offering highly versatile, scalable, and next-generation no-money sweepstakes software solutions that deliver world-class casino gaming experiences without financial barriers.
            </p>
          </motion.div>

          {/* Vision Card */}
          <motion.div as="div"
            whileHover={{ y: -5 }}
            className="bg-dark p-10 rounded-[40px] text-white relative overflow-hidden group"
          >
            <div className="absolute -bottom-10 -right-10 text-white/5 group-hover:scale-110 transition-transform duration-700">
              <FiEye size={200} />
            </div>
            <div className="flex items-center gap-3 mb-8 text-accent">
              <span className="w-10 h-[1px] bg-accent" />
              <span className="text-[10px] font-black uppercase tracking-widest">[ PROTOCOL_VISION ]</span>
            </div>
            <h4 className="text-2xl font-black uppercase mb-6">Our Vision</h4>
            <p className="text-sm font-medium opacity-60 leading-loose">
              To revolutionise no-money casinos and transform the gaming sector by driving innovation, adapting technological advancements, and encouraging creativity to develop extraordinary solutions that appeal to players around the globe.
            </p>
          </motion.div>
        </div>

        {/* Tier 3: The Visionary Dossier (Leader Section) */}
        <div className="relative">
          <div className="bg-white rounded-[60px] border border-primary/5 p-8 md:p-16 flex flex-col lg:flex-row gap-16 items-center">
            
            {/* Leader Image with Technical Frame */}
            <div className="relative w-full lg:w-1/3 aspect-[4/5] md:aspect-square lg:aspect-[3/4] rounded-[40px] overflow-hidden group">
              <Image 
                src="https://www.gammasweep.com/wp-content/uploads/2024/10/Layer-0-1-1.png" // Ensure path is correct
                alt="Trevor - Visionary Leader"
                fill
                className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent opacity-60" />
              <div className="absolute top-6 left-6 p-3 bg-white/10 backdrop-blur-md rounded-xl border border-white/20">
                <FiShield className="text-white" />
              </div>
            </div>

            {/* Leader Content */}
            <div className="lg:w-2/3">
              <RiDoubleQuotesL className="text-6xl text-accent mb-6" />
              <h4 className="text-primary font-black text-xs uppercase tracking-[0.5em] mb-4">Meet Our Visionary Leader</h4>
              <h3 className="text-4xl md:text-5xl font-black uppercase mb-8">Trevor</h3>
              <p className="text-xl font-bold opacity-70 italic mb-10 leading-relaxed">
                "Trevor believes in fostering a culture of innovation and excellence, leading our mission to empower customers by delivering world-class social casino solutions."
              </p>
              
              {/* Leader's Technical Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 py-8 border-t border-primary/5">
                <div>
                  <p className="text-3xl font-black text-primary">13+</p>
                  <p className="text-[10px] font-black opacity-40 uppercase tracking-widest">Years Experience</p>
                </div>
                <div>
                  <p className="text-3xl font-black text-primary">600+</p>
                  <p className="text-[10px] font-black opacity-40 uppercase tracking-widest">Professionals</p>
                </div>
                <div>
                  <p className="text-3xl font-black text-primary">20+</p>
                  <p className="text-[10px] font-black opacity-40 uppercase tracking-widest">Deployments</p>
                </div>
                <div className="flex flex-col justify-center">
                  <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-accent hover:text-primary transition-colors">
                    Join Mission <FiArrowRight />
                  </button>
                </div>
              </div>

              {/* Verified Badge */}
              <div className="mt-8 inline-flex items-center gap-4 px-6 py-3 bg-accent/10 rounded-full border border-accent/20">
                <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                <span className="text-[10px] font-black uppercase tracking-widest text-secondary">
                  Shape the future of sweepstakes casinos with us
                </span>
              </div>
            </div>
          </div>

          {/* Background Decorative Element */}
          <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10" />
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
      {/* 6. PARTNERS & CERTIFIED EXCELLENCE MARQUEE */}
<div className="py-24 overflow-hidden border-b border-primary/5 bg-white/30 backdrop-blur-sm">
  <motion.p 
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 0.3 }}
    className="text-center text-[10px] font-black uppercase tracking-[0.5em] mb-16"
  >
    Certified Excellence & Strategic Partners
  </motion.p>
  
  <div className="flex animate-marquee whitespace-nowrap gap-24 items-center">
    {/* We duplicate the array to create a seamless loop */}
    {[...partners, ...partners].map((p, i) => (
      <div 
        key={`${p.name}-${i}`} 
        className="flex items-center gap-12 group"
      >
        {/* The Image Container */}
        <div className="relative h-10 w-32 md:h-12 md:w-40 transition-all duration-500 filter grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110">
          <Image
            src={p.image}
            alt={`${p.name} Brand Partner`}
            fill
            className="object-contain"
            sizes="(max-width: 768px) 128px, 160px"
          />
        </div>

        {/* HUD Technical Separator Pill */}
        <div className="flex items-center gap-2">
          <div className="h-1 w-8 bg-primary/10 rounded-full group-hover:bg-accent/40 transition-colors" />
          <div className="w-1.5 h-1.5 rounded-full bg-primary/20 group-hover:bg-accent group-hover:animate-pulse" />
        </div>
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
              <div className="text-3xl font-black tracking-tighter uppercase mb-8">
                
                <Image
              src="/logo.svg"
              alt={`logo`}
              width={200}
              height={100}
              className="object-contain"
              sizes="(max-width: 768px) 128px, 160px"
            />
              </div>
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