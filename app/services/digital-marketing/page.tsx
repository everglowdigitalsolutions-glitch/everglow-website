'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Particles from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import * as Icons from 'lucide-react';

// --- 1. DATA ARRAYS ---
interface Slide {
  title: string;
  image: string;
}

const slides: Slide[] = [
  { title: "Immersive Tech Experience", image: "/image1slide.jpeg" },
  { title: "AI-Powered Strategy", image: "/digit.png" },
  { title: "Digital Transformation", image: "/pic11.png" },
];

const DynamicIcon = ({ name }: { name: string }) => {
  // @ts-ignore
  const LucideIcon = Icons[name];
  return <LucideIcon size={28} strokeWidth={2} />;
};


const gridData = [
  { 
    title: "Audience Growth & Visibility", 
    description: "Social Media Management, SEO, Paid Advertising", 
    icon: "TrendingUp" // Lucide icon name
  },
  { 
    title: "Content & Engagement", 
    description: "Content Creation, Brand identity, Email & WhatsApp Marketing", 
    icon: "MessageSquareHeart" 
  },
  { 
    title: "AI-Powered Marketing Systems", 
    description: "AI Chatbots, AI Content Automation, Voice AI Assistants", 
    icon: "Bot" 
  },
  { 
    title: "Sales & Conversion Systems", 
    description: "AI Lead Generation, Funnel Automation, Predictive Analytics", 
    icon: "Target" 
  }
];

const bgColors = [
  "bg-blue-500/10",
  "bg-indigo-600/10",
  "bg-yellow-500/10",
];

const serviceCards = [
  {
    number: "1",
    title: "Audience Growth & Visibility",
    themeColor: "bg-blue-600",
    lightBg: "bg-blue-50",
    textColor: "text-blue-800",
    features: ["Social Media Management", "SEO (Search Engine Optimization)", "Paid Advertising"],
    footer: "Build a solid foundation for earning online"
  },
  {
    number: "2",
    title: "Content & Engagement",
    themeColor: "bg-[#FFBA00]",
    lightBg: "bg-yellow-50",
    textColor: "text-yellow-800",
    features: ["Content Creation & Brand Storytelling", "Brand identity development", "Email, SMS & WhatsApp Marketing", "Influencer & Social-Commerce Campaigns"],
    footer: "Engage your audience and build meaningful connection"
  },
  {
    number: "3",
    title: "AI-Powered Marketing Systems",
    themeColor: "bg-emerald-500",
    lightBg: "bg-emerald-50",
    textColor: "text-emerald-800",
    features: ["AI Chatbots for Customer Support", "AI Content Automation", "Voice AI Assistants"],
    footer: "Automate communication and enhance customer experience"
  },
  {
    number: "4",
    title: "Sales & Conversion Systems",
    themeColor: "bg-purple-600",
    lightBg: "bg-purple-50",
    textColor: "text-purple-800",
    features: ["AI Lead Generation & CRM Automation", "Sales & Funnel Automation Systems", "Predictive Marketing Analytics"],
    footer: "Convert attention into revenue and scale efficiently"
  }
];

// --- 2. MAIN COMPONENT ---
    export default function ServicesPage() {
  // Define BOTH states here at the top
  const [index, setIndex] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <main className="relative min-h-screen bg-[#070b24] text-white">
      {/* Background Particles */}
      <Particles
        id="tsparticles"
        options={{
          particles: {
            color: { value: "#FFBA00" },
            links: { color: "#FFBA00", distance: 150, enable: true, opacity: 0.2, width: 1 },
            move: { enable: true, speed: 1.5 },
            number: { value: 50 },
            opacity: { value: 0.4 },
          },
          interactivity: { events: { onHover: { enable: true, mode: "grab" } } },
        }}
        className="absolute inset-0 z-0"
      />

      <div className="relative z-10">
      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full z-50 border-b border-white/10 bg-[#1B2EA6]/90 backdrop-blur-xl">
              <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
                  {/* Logo */}
                  <div className="flex items-center cursor-pointer">
                    <img src="/primarylogo.png" alt="Everglow Logo" className="w-auto h-10 object-contain" />
                  </div>
                  <button 
              className="md:hidden text-white font-bold text-2xl p-4 z-[101] relative" 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? "✕" : "☰"}
            </button>
              
                  {/* Desktop Navigation */}
                  <div className="hidden md:flex items-center gap-8 text-xs font-bold uppercase tracking-widest text-white/70">
                    <a href="/#hub" className="hover:text-white transition-colors">Home</a>
                    
              
                    {/* Services Dropdown */}
                    
      <div className="relative group h-20 flex items-center">
        <button className="hover:text-white transition-colors flex items-center gap-1">
          Services ▾
        </button>
        
        {/* Dropdown Menu */}
        <div className="absolute left-0 top-full w-64 bg-[#070b24] text-white shadow-2xl rounded-xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
  
  <Link href="/services/digital-marketing" className="block px-4 py-3 hover:bg-[#1B2EA6] transition-colors">
     Digital Marketing & AI-Powered Solutions
  </Link>
  
  <Link href="/services/training" className="block px-4 py-3 hover:bg-[#1B2EA6] transition-colors">
     Digital Entrepreneurship & Training
  </Link>
  
</div>
      </div>
              
                    {/* About Dropdown */}
                    <div className="relative group h-20 flex items-center">
                      <button className="hover:text-white transition-colors flex items-center gap-1">
                        About ▾
                      </button>
                      <div className="absolute left-0 top-full w-48 bg-white text-[#1B2EA6] shadow-2xl rounded-xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                        <Link href="/about" className="hover:text-[#FFBA00] transition-colors">
  About Us
</Link>
                        
                      </div>
                    </div>
              
                      <Link href="/portfolio" className="hover:text-white transition-colors">
                      Portfolio
                    </Link>
                  </div>
              
                  {/* CTA Button */}
                  <Link 
                    href="https://wa.me/254790601701" 
                    target="_blank"
                    className="bg-[#FFBA00] hover:bg-[#e0a400] text-[#1B2EA6] text-xs font-black uppercase tracking-wider py-3 px-6 rounded-lg transition-all duration-300 shadow-lg"
                  >
                    Get Free Consultation
                  </Link>
                </div>
            </nav>
          {/* MOBILE MENU */}
        {isMenuOpen && (
  <div className="md:hidden fixed inset-0 z-[100] bg-[#1B2EA6] flex flex-col items-center justify-center gap-8 text-3xl font-bold text-white p-6">
    {/* Navigation Links */}
    <Link href="/#hub" onClick={() => setIsMenuOpen(false)}>Home</Link>
    
    <div className="flex flex-col items-center gap-4">
      <span className="text-yellow-500 text-sm uppercase tracking-widest">Services</span>
      <Link href="/services/digital-marketing" onClick={() => setIsMenuOpen(false)}>Digital Marketing</Link>
      <Link href="/services/training" onClick={() => setIsMenuOpen(false)}>Training</Link>
    </div>

    <Link href="/about" onClick={() => setIsMenuOpen(false)}>About</Link>
    <Link href="/portfolio" onClick={() => setIsMenuOpen(false)}>Portfolio</Link>

    {/* CLOSE MENU BUTTON AT THE BOTTOM */}
    <button 
      onClick={() => setIsMenuOpen(false)}
      className="mt-10 border border-white/20 px-8 py-3 rounded-full text-lg hover:bg-white/10 transition-colors"
    >
      Close Menu
    </button>
  </div>
)}
      
      {/* PAGE CONTENT */}
      <div className="pt-32 max-w-7xl mx-auto px-6 min-h-screen grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
  <div className="space-y-6">
    {/* 1. Label: Keep it small and spaced out */}
    <span className="block text-[#FFBA00] font-bold uppercase tracking-[0.3em] text-xs">
      Division 1
    </span>

    {/* 2. Headline: Bold, commanding, but distinct */}
    <h1 className="text-6xl md:text-7xl font-black text-white leading-[1.1]">
      Digital Marketing & <br/>AI-Powered Solutions
    </h1>

    {/* 3. Sub-headline: Softer weight for readability */}
    <p className="text-lg md:text-xl text-white/80 font-normal max-w-lg leading-relaxed border-l-2 border-[#FFBA00] pl-6 py-1">
      We help individuals and businesses grow visibility, attract the right audience, and convert attention into measurable revenue.
    </p>
  </div>
  
        

        {/* Carousel Container */}
        <div className={`relative w-full max-w-lg ${bgColors[index]} backdrop-blur-md border border-white/10 p-8 rounded-[2rem] shadow-2xl flex flex-col items-center transition-colors duration-700 ease-in-out`}>
          
          <div className="flex flex-row items-center justify-center gap-4 w-full h-64 overflow-hidden py-10">
            <div className="w-24 h-24 rounded-full opacity-40 scale-75 overflow-hidden flex-shrink-0 bg-white/20">
              <img src={slides[(index - 1 + slides.length) % slides.length].image} className="w-full h-full object-cover" />
            </div>
            <div className="w-54 h-64 rounded-full border-4 border-white shadow-xl overflow-hidden bg-white flex-shrink-0 z-10">
              <img src={slides[index].image} className="w-full h-full object-cover" />
            </div>
            <div className="w-24 h-24 rounded-full opacity-40 scale-75 overflow-hidden flex-shrink-0 bg-white/20">
              <img src={slides[(index + 1) % slides.length].image} className="w-full h-full object-cover" />
            </div>
          </div>

          <p className="text-white font-bold text-center mt-4 tracking-widest uppercase text-sm drop-shadow-md">
            {slides[index].title}
          </p>

          {/* Navigation Controls - Updated text to white for visibility */}
          <div className="flex justify-between w-full mt-6 px-8">
            <button onClick={() => setIndex((i) => (i - 1 + slides.length) % slides.length)} className="text-white text-3xl font-bold hover:scale-110 transition-transform">←</button>
            <button onClick={() => setIndex((i) => (i + 1) % slides.length)} className="text-white text-3xl font-bold hover:scale-110 transition-transform">→</button>
          </div>
        </div>
      </div>
      {/* ADD THIS NEW SECTION BELOW YOUR CAROUSEL DIV */}
     {/* CHALLENGE SECTION */}
<section className="py-24 bg-[#F8F9FC]">
  <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
    <div className="space-y-6">
      <h2 className="text-5xl font-black leading-tight text-[#070b24]">
        Digital Marketing & <br/><span className="block text-[#FFBA00] font-bold">AI-Powered Solutions.</span>
      </h2>
      <p className="text-gray-600 text-lg leading-relaxed">
        This helps you get found, grow faster, and turn visibility into real business results.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {gridData.map((item, i) => (
        <motion.div 
          key={i}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
          className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col gap-3 hover:shadow-lg transition-shadow"
        >
          <div className="text-3xl">{item.icon}</div>
          <h3 className="text-lg font-bold text-[#070b24]">{item.title}</h3>
          <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
        </motion.div>
      ))}
    </div>
  </div>
</section>

{/* SERVICES GRID WITH "POP" EFFECT */}
<section className="max-w-7xl mx-auto px-6 pb-32 mt-20">
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
    {serviceCards.map((card, idx) => (
      <motion.div 
        key={idx} 
        whileHover={{ y: -15, scale: 1.05 }} 
        className="group bg-[#111633]/80 border border-white/10 rounded-[2rem] p-8 flex flex-col h-full hover:border-[#FFBA00]/50 transition-all shadow-xl"
      >
        {/* ICON AREA */}
        <div className="w-12 h-12 mb-6 rounded-xl bg-[#070b24] flex items-center justify-center text-[#FFBA00] group-hover:bg-[#FFBA00] group-hover:text-[#1B2EA6] transition-all">
          {idx === 0 && <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 2v20M2 12h20M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z"/></svg>}
          {idx === 1 && <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>}
          {idx === 2 && <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg>}
          {idx === 3 && <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>}
        </div>

        <h3 className="font-black text-xl mb-6 text-white">{card.number}. {card.title}</h3>
        
        <ul className="space-y-4 mb-8 flex-1">
          {card.features.map((f, i) => (
            <li key={i} className="text-white/70 text-sm flex items-start">
              <span>•</span><span className="ml-2">{f}</span>
            </li>
          ))}
        </ul>
        
        <div className="pt-6 border-t border-white/10">
          <p className="text-xs font-bold text-white/60 leading-relaxed uppercase tracking-wider group-hover:text-white transition-colors">
            {card.footer}
          </p>
        </div>
      </motion.div>
    ))}
  </div>
</section>

        {/* PROFESSIONAL FOOTER */}
        {/* PROFESSIONAL FOOTER */}
      <footer className="w-full border-t border-white/10 bg-[#070b24] mt-20">
        <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
          
          {/* Column 1: Brand Info */}
          <div className="space-y-4">
            <img src="/primarylogo.png" alt="Everglow Logo" className="h-8 w-auto object-contain" />
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              Empowering businesses with AI-driven digital strategies and immersive technology experiences.
            </p>
          </div>

          {/* Column 2: Navigation */}
          <div className="space-y-4">
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-4">Quick Links</h4>
            <ul className="space-y-2 text-white/70 text-sm">
              <Link href="/about" className="hover:text-[#FFBA00] transition-colors">
                  About Us
                </Link>
              <li><a href="#portfolio" className="hover:text-[#FFBA00] transition-colors">Portfolio</a></li>
              <li><a href="/services/consulting" className="hover:text-[#FFBA00] transition-colors">Consulting Services</a></li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div className="space-y-4">
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-4">Contact</h4>
            <div className="space-y-2 text-white/70 text-sm">
              <p>Email: contact@everglow.com</p>
              <p>WhatsApp: +254 790 601 701</p>
            </div>
          </div>
        </div>

        {/* Copyright Bar */}
        <div className="max-w-7xl mx-auto px-6 py-8 border-t border-white/5 text-center md:text-left">
          <p className="text-white text-xs">
            © {new Date().getFullYear()} Everglow Digital. All rights reserved.
          </p>
        </div>
      </footer>
      </div>
    </main>
  );
}