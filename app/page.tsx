'use client';

import { motion, useSpring, useTransform, useInView } from "framer-motion";
import WorkGrid from '../components/WorkGrid';
import { Bot, ShoppingCart, Globe } from 'lucide-react';
import EventGallery from '../components/EventGallery'; // This will now work!
import { useState, useEffect, useRef } from 'react'; 
import Link from 'next/link';
import Image from 'next/image'; // 👈 Optimized Next.js image processor imported
import ProjectEstimator from './ProjectEstimator';

function Counter({ value }: { value: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  
  // Extract numbers from string (e.g., "500" from "500+")
  const numericValue = parseInt(value.replace(/[^0-9]/g, ""));
  const motionValue = useSpring(0, { duration: 2000 });

  useEffect(() => {
    if (isInView) {
      motionValue.set(numericValue);
    }
  }, [isInView, numericValue, motionValue]);

  const display = useTransform(motionValue, (latest) => Math.round(latest));

  return (
    <span ref={ref}>
      <motion.span>{display}</motion.span>
      {value.replace(/[0-9]/g, "")} {/* Keeps the "+" or "%" symbol */}
    </span>
  );
}

const services = [
  { title: "Digital Automation", description: "Turn manual tasks into automated revenue streams." },
  { title: "Custom Bot Development", description: "Smart agents tailored for your business needs." },
  { title: "Strategic Consulting", description: "Bridge the gap between raw skill and scale." }
];

export default function EverglowFullLandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // Dynamic Text Cycling State Logic
  const services = [
    "Social Media Management",
    "SEO & Paid Advertising",
    "AI Chatbots & Automation",
    "Online courses & freelancing systems",
    "Personal Branding Programmes",
    "E-Commerce & Digital Payment Setup",
    "E-commerce & brand setup",
    "Business Process Automation",
    "Financial Systems & Tools",
    "E-Commerce & Digital Payment Setup",
    "AI for Entrepreneurs Workshops"
  ];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fade, setFade] = useState(true);

  // Trailing Cursor States with Motion Visibility Logic
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [trailPos, setTrailPos] = useState({ x: -100, y: -100 });
  const [isMoving, setIsMoving] = useState(false);
  const stopTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % services.length);
        setFade(true);
      }, 300);
    }, 3000);
    return () => clearInterval(interval);
  }, [services.length]);

  // Global Pointer/Scroll Event Handler
  useEffect(() => {
    const handlePointerActivity = (clientX: number, clientY: number) => {
      setMousePos({ x: clientX, y: clientY });
      setIsMoving(true);

      if (stopTimeoutRef.current) clearTimeout(stopTimeoutRef.current);
      
      stopTimeoutRef.current = setTimeout(() => {
        setIsMoving(false);
      }, 400);
    };

    const onMouseMove = (e: MouseEvent) => handlePointerActivity(e.clientX, e.clientY);
    
    const onScroll = () => {
      setIsMoving(true);
      if (stopTimeoutRef.current) clearTimeout(stopTimeoutRef.current);
      stopTimeoutRef.current = setTimeout(() => {
        setIsMoving(false);
      }, 400);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      if (stopTimeoutRef.current) clearTimeout(stopTimeoutRef.current);
    };
  }, []);

  // Mathematical Interpolation (Lerp) Loop for the trail animation
  useEffect(() => {
    let animationFrameId: number;
    
    const updateTrailPosition = () => {
      setTrailPos((prev) => {
        const easeFactor = 0.15; 
        const targetX = prev.x + (mousePos.x - prev.x) * easeFactor;
        const targetY = prev.y + (mousePos.y - prev.y) * easeFactor;
        return { x: targetX, y: targetY };
      });
      animationFrameId = requestAnimationFrame(updateTrailPosition);
    };
    
    animationFrameId = requestAnimationFrame(updateTrailPosition);
    return () => cancelAnimationFrame(animationFrameId);
  }, [mousePos]);

  return (
    <main className="min-h-screen bg-[#F0F1F5] text-slate-800 font-sans antialiased selection:bg-[#1B2EA6]/10 selection:text-[#1B2EA6] relative overflow-x-hidden">
      
      {/* GLOBAL RETICLE SCROLL TRACKER AURA */}
      <div 
        className={`fixed pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 hidden md:flex items-center justify-center transition-opacity duration-300 ${
          isMoving ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          left: `${trailPos.x}px`,
          top: `${trailPos.y}px`,
        }}
      >
        <div className="w-10 h-10 rounded-full border border-[#FFBA00] opacity-60 animate-spin" style={{ animationDuration: '6s' }} />
        <div className="absolute w-2 h-2 rounded-full bg-[#FFBA00] shadow-[0_0_10px_#FFBA00]" />
      </div>
      

      <style jsx global>{`
        @keyframes techLineMove {
          0% { stroke-dashoffset: 100; transform: translateY(0px); }
          50% { transform: translateY(-8px); }
          100% { stroke-dashoffset: 0; transform: translateY(0px); }
        }
        @keyframes pulseGlow {
          0%, 100% { transform: scale(1); text-shadow: 0 0 4px rgba(255, 186, 0, 0); }
          50% { transform: scale(1.02); text-shadow: 0 0 12px rgba(255, 186, 0, 0.5); }
        }
        @keyframes floatingLogo {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-12px) rotate(1deg); }
        }
        @keyframes popNodeParticle {
          0%, 100% { transform: scale(0.6); opacity: 0.3; filter: drop-shadow(0 0 2px currentColor); }
          50% { transform: scale(1.3); opacity: 1; filter: drop-shadow(0 0 12px currentColor); }
        }
        .moving-track-1 { animation: techLineMove 14s linear infinite; }
        .moving-track-2 { animation: techLineMove 20s linear infinite reverse; }
        .animate-pulse-glow { display: inline-block; animation: pulseGlow 2.5s ease-in-out infinite; }
        .animate-logo-float { animation: floatingLogo 6s ease-in-out infinite; }
        .animate-pop-node { animation: popNodeParticle 4s ease-in-out infinite; }
      `}</style>

      {/* 1. BRAND NAVIGATION BAR */}
     <nav className="fixed top-0 left-0 w-full z-50 border-b border-white/10 bg-[#1B2EA6]/90 backdrop-blur-xl">
  <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center text-white/70">
    {/* Logo */}
    <div className="flex items-center cursor-pointer">
      <img src="primarylogo.png" alt="Everglow Logo" className="w-auto h-10 object-contain" />
    </div>

    <button 
            className="md:hidden text-white font-bold text-2xl p-4 z-[101] relative" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? "✕" : "☰"}
          </button>
   
    
    {/* Desktop Navigation */}
    <div className="hidden md:flex items-center gap-8 text-xs font-bold uppercase tracking-widest">
      <a href="#hub" className="hover:text-white transition-colors">Home</a>
      

      {/* Services Dropdown */}
      <div className="relative group h-20 flex items-center">
        <button className="hover:text-white transition-colors flex items-center gap-1">
          Services ▾
        </button>
        <div className="absolute left-0 top-full w-64 bg-[#070b24]/50 text-white shadow-2xl rounded-xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
  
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
        <Link href="/about" className="block px-4 py-3 hover:bg-slate-50 transition-colors">
            About Us
          </Link>
        <div className="absolute left-0 top-full w-48 bg-white text-[#1B2EA6] shadow-2xl rounded-xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
          
        </div>
      </div>

      <Link href="/portfolio" className="hover:text-white transition-colors">
  Portfolio
</Link>
    </div>

    <Link 
      href="https://wa.me/254790601701" 
      target="_blank"
      className="bg-[#FFBA00] hover:bg-[#e0a400] text-[#1B2EA6] text-xs font-black uppercase tracking-wider py-3 px-6 rounded-lg transition-all duration-300 shadow-lg"
    >
      Get Free Consultation
    </Link>
  </div>
</nav>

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

     {/* 2. HERO BLOCK WITH LOGO EMBEDDED */}
<section id="hub" className="w-full relative overflow-hidden py-24 px-6 bg-[#070b24]">
  
  {/* Layer 1: Ambient Glows (Premium Depth) */}
  <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-blue-900/20 rounded-full blur-[150px] pointer-events-none" />
  <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-indigo-900/20 rounded-full blur-[150px] pointer-events-none" />

  {/* Layer 2: Background Decor (Your Original Tracks + Grid) */}
  <div className="absolute inset-0 pointer-events-none opacity-40">
    <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: 'radial-gradient(#ffffff 1.5px, transparent 1.5px)', backgroundSize: '24px 24px' }} />
    <svg className="absolute inset-0 w-full h-full opacity-[0.12]" xmlns="http://www.w3.org/2000/svg">
      <path className="moving-track-1" d="M-100,100 Q 300,300 700,50 Q 1100,-100 1600,200" fill="none" stroke="#ffffff" strokeWidth="2" strokeDasharray="12 6" />
      <path className="moving-track-2" d="M0,300 Q 400,100 900,400 Q 1300,200 1800,500" fill="none" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="16 8" />
    </svg>
  </div>

  {/* Layer 3: Main Content (Stage) */}
  <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
    
    {/* Left Column */}
    <motion.div 
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={{
        hidden: { opacity: 0, x: -50 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.8, staggerChildren: 0.2 } }
      }}
      className="lg:col-span-7 text-center lg:text-left space-y-8 flex flex-col items-center lg:items-start"
    >
      <motion.div variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }} className="inline-flex items-center gap-2.5 bg-white/10 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FFBA00] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FFBA00]"></span>
        </span>
        <span className="text-[11px] font-bold tracking-[0.18em] text-white uppercase font-mono">Strategic Blueprint 2026 – 2030</span>
      </motion.div>
      
      <motion.h1 variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="text-4xl md:text-6xl font-black tracking-tight text-white leading-[1.15] w-full">
        Your profession is not your <br />
        <span className="block text-[#FFBA00] drop-shadow-[0_4px_12px_rgba(255,186,0,0.2)] mt-1">only income source.</span>
      </motion.h1>
      
      <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="block text-xs md:text-sm font-mono tracking-[0.15em] text-white/60 uppercase font-bold">
        <span>Our solutions:</span>
        <span className="inline-block bg-[#070b24] border border-white/10 px-6 py-2.5 rounded-2xl shadow-[0_12px_30px_rgba(0,0,0,0.3)] mt-3">
          <span className="text-xl md:text-3xl font-sans font-black text-transparent bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-amber-300 bg-clip-text">
            {services[currentIndex]}
          </span>
        </span>
      </motion.div>

      <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center w-full max-w-md pt-2">
        <Link href="https://wa.me/254790601701" target="_blank" className="w-full sm:w-auto text-center bg-[#FFBA00] hover:bg-[#e0a400] text-[#1B2EA6] font-extrabold text-xs uppercase py-3.5 px-8 rounded-xl transition-all hover:scale-105 active:scale-95 shadow-[0_4px_20px_rgba(255,186,0,0.25)]">
          Apply to Next Cohort
        </Link>
        <a href="#divisions" className="w-full sm:w-auto text-center bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs uppercase py-3.5 px-8 rounded-xl transition-all backdrop-blur-sm">
          Explore Solutions
        </a>
      </motion.div>
    </motion.div>

    {/* Right Column (Constellation + Entry Animation) */}
    <motion.div 
  initial={{ opacity: 0, scale: 0.8 }}
  whileInView={{ opacity: 1, scale: 1 }}
  transition={{ duration: 1, delay: 0.4 }}
  className="lg:col-span-5 flex items-center justify-center relative min-h-[380px] w-full"
>
  {/* Orbital Container */}
  <div className="relative w-72 h-72 flex items-center justify-center">
    
  {/* Animated Orbital Path */}
  <motion.div 
    animate={{ rotate: 360 }} 
    transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
    className="absolute inset-0 z-0"
  >
    {/* Tool 1: AI/Bot Icon (Top) */}
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-12 bg-[#0d1859]/80 backdrop-blur-md border border-white/10 rounded-full flex items-center justify-center shadow-lg">
      <Bot className="w-6 h-6 text-[#FFBA00]" />
    </div>

    {/* Tool 2: Globe Icon (Right - Added) */}
    <div className="absolute top-1/2 right-0 -translate-y-1/2 w-12 h-12 bg-[#0d1859]/80 backdrop-blur-md border border-white/10 rounded-full flex items-center justify-center shadow-lg">
      <Globe className="w-6 h-6 text-[#FFBA00]" />
    </div>

    {/* Tool 3: Shopping/Payment Icon (Bottom-Left) */}
    <div className="absolute bottom-4 left-4 w-10 h-10 bg-[#0d1859]/80 backdrop-blur-md border border-white/10 rounded-full flex items-center justify-center shadow-lg">
      <ShoppingCart className="w-5 h-5 text-[#FFBA00]" />
    </div>
  </motion.div>

  {/* Your Central Logo */}
  <div className="relative z-10 w-72 h-72 flex items-center justify-center animate-logo-float">
    <svg className="absolute w-[140%] h-[140%] opacity-40 pointer-events-none overflow-visible" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="200" cy="200" r="100" stroke="rgba(255,255,255,0.25)" strokeWidth="1" strokeDasharray="4 4" />
      <circle cx="200" cy="200" r="140" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
      <circle cx="160" cy="220" r="120" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
    </svg>
    <div className="relative w-36 h-36 rounded-full bg-gradient-to-tr from-[#0b1754] via-[#1B2EA6] to-[#3b52e0] p-[3px] border border-white/20 flex items-center justify-center">
      <div className="w-full h-full rounded-full bg-[#0d1859]/90 flex items-center justify-center relative overflow-hidden backdrop-blur-sm">
        <Image src="/my-profile3.png" alt="Everglow Digital Logo" fill sizes="144px" className="object-cover rounded-full" priority />
      </div>
    </div>
  </div>
</div>
</motion.div>
  </div>
<div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#070b24] to-transparent pointer-events-none" />
</section>

      <section id="testimonials" className="w-full bg-slate-50/50 py-20 overflow-hidden border-t border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 mb-12 text-center space-y-3">
          <h2 className="text-3xl md:text-4xl font-black text-[#1B2EA6] tracking-tight">What Our Clients Say</h2>
          
          {/* Google Rating Badge Breakdown matching image_c21eb6.jpg */}
          <div className="flex items-center justify-center gap-2 text-sm font-semibold text-slate-700">
            <span className="text-blue-600 font-bold flex items-center gap-1">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12.24 10.285V13.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.866-3.577-7.866-8s3.536-8 7.866-8c2.46 0 4.105 1.025 5.047 1.926l2.427-2.334C18.155 2.514 15.476 1 12.24 1 6.033 1 1 6.033 1 12.24s5.033 11.24 11.24 11.24c6.478 0 10.793-4.537 10.793-10.986 0-.743-.08-1.31-.178-1.81H12.24z"/></svg>
              Google
            </span>
            <span className="text-slate-900 font-black text-base ml-1">4.9</span>
            <div className="flex text-amber-400 text-xs">★★★★★</div>
            <span className="text-xs text-slate-400 font-medium border-l border-slate-200 pl-2">Based on real reviews</span>
          </div>
        </div>

        {/* Outer Scrolling Wrapper Container */}
        <div className="relative flex w-full overflow-x-hidden pointer-events-none before:absolute before:left-0 before:top-0 before:z-10 before:h-full before:w-32 before:bg-gradient-to-r before:from-slate-50 before:to-transparent after:absolute after:right-0 after:top-0 after:z-10 after:h-full after:w-32 after:bg-gradient-to-l after:from-slate-50 after:to-transparent">
          
          {/* Marquee Track Track Loop (Rendered twice to create a seamless infinite scroll wheel) */}
          <div className="flex gap-6 animate-marquee whitespace-nowrap min-w-full">
            {[...Array(2)].map((_, listIdx) => (
              <div key={listIdx} className="flex gap-6 shrink-0 justify-around min-w-full">
                {[
                  { 
    name: "Muhammad Sheraz Qureshi", 
    initials: "MQ", 
    color: "bg-blue-600", 
    time: "a year ago", 
    text: "Everglow Digital completely transformed our marketing strategy. Their AI-powered solutions helped us scale our digital reach faster than we ever expected." 
  },
  { 
    name: "Rakhshanda Jabeen", 
    initials: "RJ", 
    color: "bg-orange-500", 
    time: "2 years ago", 
    text: "Exceptional digital marketing expertise. They implemented automated lead generation systems that have streamlined our entire business growth process!" 
  },
  { 
    name: "Alex Mwangi", 
    initials: "AM", 
    color: "bg-emerald-600", 
    time: "3 months ago", 
    text: "The digital entrepreneurship training provided by the team was a game-changer. They helped us integrate AI automation into our daily operations seamlessly." 
  },
  { 
    name: "David K.", 
    initials: "DK", 
    color: "bg-indigo-600", 
    time: "6 months ago", 
    text: "Top-tier digital solutions. Their team set up our entire marketing funnel with AI tools that now handle our customer engagement automatically." 
  },
  { 
    name: "Sarah L.", 
    initials: "SL", 
    color: "bg-fuchsia-600", 
    time: "1 year ago", 
    text: "A powerhouse in digital transformation. From brand strategy to AI-driven marketing automation, they have been vital to our entrepreneurial success." 
  }
                ].map((review, reviewIdx) => (
                  <div 
                    key={reviewIdx} 
                    className="w-[420px] max-w-sm shrink-0 whitespace-normal bg-white border border-slate-100 rounded-2xl p-6 shadow-[0_8px_30px_rgba(0,0,0,0.02)] flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-3">
                      {/* Card Profile Header */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-full ${review.color} text-white flex items-center justify-center font-bold text-sm shadow-sm`}>
                            {review.initials}
                          </div>
                          <div>
                            <h4 className="text-sm font-black text-slate-800">{review.name}</h4>
                            <p className="text-[11px] text-slate-400 font-medium">Google Review</p>
                          </div>
                        </div>
                        <span className="text-[11px] font-bold text-slate-400 flex items-center gap-1 bg-slate-50 px-2 py-1 rounded-md">
                          <svg className="w-3 h-3 text-blue-500" viewBox="0 0 24 24" fill="currentColor"><path d="M12.24 10.285V13.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.866-3.577-7.866-8s3.536-8 7.866-8c2.46 0 4.105 1.025 5.047 1.926l2.427-2.334C18.155 2.514 15.476 1 12.24 1 6.033 1 1 6.033 1 12.24s5.033 11.24 11.24 11.24c6.478 0 10.793-4.537 10.793-10.986 0-.743-.08-1.31-.178-1.81H12.24z"/></svg>
                          Google
                        </span>
                      </div>
                      
                      {/* Rating Stars & Timestamp */}
                      <div className="flex items-center gap-2">
                        <div className="flex text-amber-400 text-[10px]">★★★★★</div>
                        <span className="text-[10px] text-slate-400 font-medium">{review.time}</span>
                      </div>

                      {/* Review Text Body */}
                      <p className="text-slate-600 text-xs leading-relaxed line-clamp-3">"{review.text}"</p>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>

        </div>

        {/* Footer Action Links Platform Bar matching image_c21eb6.jpg */}
        <div className="max-w-4xl mx-auto px-6 mt-12 flex flex-wrap items-center justify-center gap-4">
          <Link href="https://google.com" target="_blank" className="bg-white border border-slate-200/80 shadow-sm rounded-xl px-5 py-2.5 text-xs font-bold text-slate-700 hover:border-slate-300 flex items-center gap-2 transition-all">
            <svg className="w-4 h-4 text-blue-600" viewBox="0 0 24 24" fill="currentColor"><path d="M12.24 10.285V13.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.866-3.577-7.866-8s3.536-8 7.866-8c2.46 0 4.105 1.025 5.047 1.926l2.427-2.334C18.155 2.514 15.476 1 12.24 1 6.033 1 12.24 12.24s5.033 11.24 11.24 11.24c6.478 0 10.793-4.537 10.793-10.986 0-.743-.08-1.31-.178-1.81H12.24z"/></svg>
            View all Google Reviews &rarr;
          </Link>
          <Link href="https://google.com" target="_blank" className="bg-[#1B2EA6] shadow-[0_4px_15px_rgba(27,46,166,0.3)] rounded-xl px-6 py-2.5 text-xs font-bold text-white hover:bg-[#152485] flex items-center gap-2 transition-all">
            <div className="flex text-amber-300 text-[10px]">★★★★★</div>
            Leave a Review
          </Link>
          
        </div>
      </section>


      {/* 3. NUMBERS IMPACT ROW (what cliet says) */}
    
      <section id="numbers" className="max-w-6xl mx-auto px-6 py-16">
        <div className="flex flex-col gap-2">
  {/* Label: Smaller, high-tracking for an editorial feel */}
  <span className="text-[10px] font-bold tracking-[0.35em] uppercase text-slate-400">
    Proven Impact
  </span>

  {/* Heading: Using heavy weight for the main title, cleaner spacing */}
  <h2 className="text-4xl md:text-5xl font-black text-slate-950 tracking-tighter">
    Numbers That <br className="hidden md:block" /> 
    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1B2EA6] to-[#1B2EA6]">
      Speak Volumes
    </span>
  </h2>
  
  {/* Optional small lead-in line */}
  <div className="w-full h-px bg-slate-200 mt-4 mb-2" />
</div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { 
              value: "500+", 
              label: "Projects Completed", 
              borderColor: "border-t-[4px] border-t-[#1B2EA6]",
              iconBg: "bg-gradient-to-tr from-blue-500 to-indigo-600",
              iconPath: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            },
            { 
              value: "98%", 
              label: "Client Satisfaction", 
              borderColor: "border-t-[4px] border-t-yellow-600",
              iconBg: "bg-gradient-to-tr from-purple-500 to-fuchsia-600",
              iconPath: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            },
            { 
              value: "15+", 
              label: "AI Core Automations", 
              borderColor: "border-t-[4px] border-t-cyan-500",
              iconBg: "bg-gradient-to-tr from-cyan-400 to-blue-500",
              iconPath: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            },
            { 
              value: "24/7", 
              label: "Active Pipelines", 
              borderColor: "border-t-[4px] border-t-amber-500",
              iconBg: "bg-gradient-to-tr from-amber-400 to-orange-500",
              iconPath: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
            }
          ].map((stat, i) => (
            <div 
              key={i} 
              className={`bg-white ${stat.borderColor} rounded-2xl p-8 flex flex-col items-center justify-center relative shadow-[0_10px_30px_rgba(0,0,0,0.04)] border border-slate-100 transition-transform duration-300 hover:-translate-y-1`}
            >
              {/* Top Floating App Icon Wrapper */}
              <div className={`w-12 h-12 rounded-2xl ${stat.iconBg} flex items-center justify-center text-white shadow-md mb-5`}>
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {stat.iconPath}
                </svg>
              </div>

              {/* Bold Dark Metrics Text */}
              <p className="text-4xl font-extrabold text-slate-900 tracking-tight">
  <Counter value={stat.value} />
</p>
              
              {/* Muted Descriptive Label */}
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mt-2 text-center">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>
      

      
      

      {/* 4. CORE STRATEGIC DIVISIONS */}
{/* 4. CORE STRATEGIC DIVISIONS */}
<section className="py-24 bg-slate-50">
  <div className="max-w-6xl mx-auto px-6">
    {/* Header Section */}
    <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
  {/* The "Micro-label" adds a sense of corporate structure */}
  <div className="flex items-center justify-center gap-2">
    <div className="h-[2px] w-8 bg-[#FFBA00]"></div>
    <span className="text-[10px] font-black text-[#1B2EA6] tracking-[0.25em] uppercase">Core Frameworks</span>
    <div className="h-[2px] w-8 bg-[#FFBA00]"></div>
  </div>

  <h2 className="text-4xl md:text-5xl font-black text-[#1B2EA6] tracking-tight">
    Our Operational Tracks
  </h2>
  
  <p className="text-slate-500 text-lg md:text-xl leading-relaxed font-medium">
    Operational directives broken down into <span className="text-[#1B2EA6] font-bold">specialized frameworks</span> designed for sustainable growth.
  </p>
</div>

    {/* Tracks Container */}
   {/* Tracks Container */}
    <div className="grid md:grid-cols-2 gap-8">
      
      {/* Track 01 slides in from the LEFT */}
      <motion.div 
        initial={{ opacity: 0, x: -50 }} 
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: false, margin: "-100px" }} 
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-[0_4px_24px_-6px_rgba(27,46,166,0.08)] group hover:border-[#1B2EA6]/20 transition-all"
      >
        <span className="text-xs font-black text-[#FFBA00] tracking-[0.2em] uppercase">Division 01</span>
        <h3 className="text-2xl font-bold text-[#1B2EA6] mt-2 mb-6">Digital Marketing & AI Solutions</h3>
        
        <div className="relative w-full h-56 rounded-2xl overflow-hidden mb-6">
          <Image src="/digm.jpg" alt="Digital Marketing" fill className="object-cover" />
        </div>
        
        <p className="text-slate-600 leading-relaxed">Helping businesses grow through automation, branding, and AI-powered systems.</p>
      </motion.div>

      {/* Track 02 slides in from the RIGHT */}
      <motion.div 
        initial={{ opacity: 0, x: 50 }} 
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: false, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-[0_4px_24px_-6px_rgba(27,46,166,0.08)] group hover:border-[#1B2EA6]/20 transition-all"
      >
        <span className="text-xs font-black text-[#1B2EA6] tracking-[0.2em] uppercase">Division 02</span>
        <h3 className="text-2xl font-bold text-[#1B2EA6] mt-2 mb-6">Digital Skills & Income Development</h3>
        
        <div className="relative w-full h-56 rounded-2xl overflow-hidden mb-6">
          <Image src="/ddg2.jpg" alt="Digital Skills" fill className="object-cover" />
        </div>
        
        <p className="text-slate-600 leading-relaxed">Empowering individuals with practical skills and income-generation systems.</p>
      </motion.div>

    </div>
  </div>
</section>

{/* Wrap the section in a container that sets the background color */}
<div className="bg-[#070b24]">
  <section id="services-grid" className="max-w-7xl mx-auto px-6 py-24">
    {/* Section Header */}
    <div className="text-center max-w-2xl mx-auto mb-20">
      <span className="text-[11px] font-bold tracking-[0.3em] text-[#FFBA00] uppercase opacity-80">
        Operational Pillars
      </span>
      <h2 className="text-4xl md:text-5xl font-black text-white mt-4 tracking-tight">
        Professional Solutions
      </h2>
      <div className="h-1 w-16 bg-gradient-to-r from-transparent via-[#FFBA00] to-transparent mx-auto mt-6" />
    </div>

    {/* Grid */}
    <motion.div 
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      initial="hidden"
      whileInView="visible"
      // UPDATED: Set once to false and added a negative margin for smoother triggering
      viewport={{ once: false, amount: 0.2, margin: "-100px" }}
      variants={{
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
      }}
    >
      {[
        { title: "Audience Growth", path: "M15 12a3 3 0 11-6 0 3 3 0 016 0zM2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" },
        { title: "Engagement Systems", path: "M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" },
        { title: "AI Marketing", path: "M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" },
        { title: "Conversion Systems", path: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" },
        { title: "Income Foundations", path: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" },
        { title: "Brand Growth", path: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" },
        { title: "Business Systems", path: "M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 0a2 2 0 11-4 0 2 2 0 014 0z" },
        { title: "AI Entrepreneurship", path: "M13 10V3L4 14h7v7l9-11h-7z" }
      ].map((service, idx) => (
        <motion.div 
          key={idx}
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0 }
          }}
          whileHover={{ y: -8 }}
          className="group relative bg-[#0d1435] border border-white/5 p-8 rounded-2xl hover:border-[#FFBA00]/30 transition-all duration-300"
        >
          {/* Glow effect on hover */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#FFBA00]/5 to-transparent opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity" />
          
          <div className="relative z-10 flex flex-col items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-[#FFBA00] group-hover:bg-[#FFBA00] group-hover:text-[#070b24] transition-all duration-300">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d={service.path} />
              </svg>
            </div>
            <h3 className="text-sm font-bold text-white tracking-wide uppercase leading-tight mt-2">
              {service.title}
            </h3>
          </div>
        </motion.div>
      ))}
    </motion.div>
  </section>
</div>

{/* 3.5. CLIENT TESTIMONIALS INFINITE MARQUEE */}




      {/* --- OUR WORK SECTION --- */}
{/* --- OUR TEAM SECTION --- */}
<section id="our-team" className="py-24 bg-white border-t border-slate-100">
  <div className="max-w-6xl mx-auto px-6 py-20">
  <div className="text-center mb-16 space-y-4">
    <span className="text-[#1B2EA6] font-bold text-sm tracking-[0.2em] uppercase">
      The Experts
    </span>
    
    <h2 className="text-4xl md:text-5xl font-black text-slate-900">
      Our <span className="text-[#1B2EA6]">Team</span>
    </h2>
    
    <p className="text-slate-500 text-lg max-w-2xl mx-auto leading-relaxed">
      Meet the innovators, developers, and strategists dedicated to driving 
      the next economic wave of digital excellence.
    </p>
  </div>
    
 <div className="grid md:grid-cols-3 gap-8">
  {[
    { src: '/pic44.png', name: 'Samuel Oyan', role: 'Developer' },
    { src: '/pic22.png', name: 'Emmaculate Muthoki', role: 'CEO' },
    { src: '/pic33.jpeg', name: 'Sharon & David', role: 'Marketing department' },
  ].map((member, i) => {
    // Logic: 
    // i=0 (Left): Slide from left (-50)
    // i=1 (Middle): Fade in (x: 0)
    // i=2 (Right): Slide from right (50)
    const getInitialX = () => {
      if (i === 0) return -50;
      if (i === 2) return 50;
      return 0;
    };

    return (
      <motion.div 
        key={i}
        initial={{ opacity: 0, x: getInitialX() }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: false, margin: "-100px" }}
        transition={{ 
          duration: 0.8, 
          delay: i * 0.1, 
          ease: "easeOut" 
        }}
        className="group bg-white border-2 border-slate-200 hover:border-[#1B2EA6] rounded-3xl p-4 transition-all duration-300 hover:shadow-2xl hover:shadow-[#1B2EA6]/20"
      >
        <div className="relative h-[360px] w-full rounded-2xl overflow-hidden bg-slate-100 mb-6">
          <Image 
            src={member.src} 
            alt={member.name} 
            fill
            className="object-cover object-top transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-[#1B2EA6]/0 group-hover:bg-[#1B2EA6]/10 transition-colors duration-500" />
        </div>
        
        <div className="px-2 pb-2">
          <h3 className="text-xl font-black text-slate-900 group-hover:text-[#1B2EA6] transition-colors">{member.name}</h3>
          <p className="text-[#1B2EA6] font-bold text-xs uppercase tracking-[0.2em] mt-1">{member.role}</p>
        </div>
      </motion.div>
    );
  })}
</div>
</div>
</section>

    {/* CTA Button */}


<section id="about-us" className="py-24 bg-[#070b24]">
  <div className="max-w-7xl mx-auto px-6">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      
      {/* Text Content: About Us */}
      <motion.div 
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="space-y-8"
      >
        <div className="space-y-4">
          <span className="text-[#FFBA00] font-bold tracking-[0.3em] uppercase text-[11px]">
            About Everglow
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight leading-tight">
            Empowering Innovation, <br />
            <span className="text-white/70">Transforming Africa.</span>
          </h2>
        </div>

        <p className="text-lg text-slate-300 leading-relaxed font-light">
          Everglow Digital Solutions is a Digital Innovation & Economic Empowerment Ecosystem. 
          For half a decade, we have been dedicated to bridging the digital and income gap 
          by scaling sustainable, tech-driven entrepreneurship across the continent.
        </p>
        
        <div className="p-6 border-l-2 border-[#FFBA00] bg-white/5 rounded-r-2xl">
          <h3 className="font-bold text-white mb-2 uppercase tracking-wide text-sm">Our Mission</h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            To deliver world-class digital systems, AI-powered marketing, and practical 
            entrepreneurial frameworks that empower individuals to thrive in the modern global economy.
          </p>
        </div>

        <Link href="/about">
  <button className="bg-[#FFBA00] text-[#070b24] px-10 py-4 rounded-full font-bold hover:bg-white transition-all duration-300 shadow-lg shadow-[#FFBA00]/20">
    Learn More About Our Impact
  </button>
</Link>
      </motion.div>

      {/* Image with Reveal Effect */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.2 }}
        className="relative w-full h-[500px] rounded-3xl overflow-hidden shadow-2xl border border-white/10"
      >
        <div className="absolute inset-0 bg-[#FFBA00]/10 mix-blend-overlay z-10" />
        <img 
          src="/EVERGLOW CARO.jpeg" 
          alt="Everglow Digital Solutions Team" 
          className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700" 
        />
      </motion.div>

    </div>
  </div>

  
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
              <li>
  <Link href="/about" className="hover:text-[#FFBA00] transition-colors">
    About Us
  </Link>
</li>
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
      </footer>
      
</section>
{/* 7. SYSTEM FOOTER */}
          <footer className="w-full text-center py-12 border-t border-[#1B2EA6]/10 bg-white">
            <p className="text-xs font-semibold tracking-wide text-slate-500 max-w-3xl mx-auto px-6">
              &copy; {new Date().getFullYear()} Everglow Digital Solutions. Igniting Ideas. Empowering Innovation. Transforming Africa Digitally.
            </p>
          </footer>
        </main>
      );
    }