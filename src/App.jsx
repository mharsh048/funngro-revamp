
import React, { useState, useEffect, lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { motion, AnimatePresence } from "framer-motion";


const ArrowRight = lazy(() => import('lucide-react/dist/esm/icons/arrow-right'));
const Rocket = lazy(() => import('lucide-react/dist/esm/icons/rocket'));
const Sparkles = lazy(() => import('lucide-react/dist/esm/icons/sparkles'));
const Sun = lazy(() => import('lucide-react/dist/esm/icons/sun'));
const Moon = lazy(() => import('lucide-react/dist/esm/icons/moon'));
const Building2 = lazy(() => import('lucide-react/dist/esm/icons/building-2'));
const Coins = lazy(() => import('lucide-react/dist/esm/icons/coins'));
const Zap = lazy(() => import('lucide-react/dist/esm/icons/zap'));
const Users = lazy(() => import('lucide-react/dist/esm/icons/users'));
const Trophy = lazy(() => import('lucide-react/dist/esm/icons/trophy'));
const Menu = lazy(() => import('lucide-react/dist/esm/icons/menu'));
const X = lazy(() => import('lucide-react/dist/esm/icons/x'));
const Briefcase = lazy(() => import('lucide-react/dist/esm/icons/briefcase'));
const Code = lazy(() => import('lucide-react/dist/esm/icons/code'));
const Palette = lazy(() => import('lucide-react/dist/esm/icons/palette'));
const BarChart = lazy(() => import('lucide-react/dist/esm/icons/bar-chart'));
const Target = lazy(() => import('lucide-react/dist/esm/icons/target'));
const Globe = lazy(() => import('lucide-react/dist/esm/icons/globe'));
const CheckCircle = lazy(() => import('lucide-react/dist/esm/icons/check-circle'));
const TrendingUp = lazy(() => import('lucide-react/dist/esm/icons/trending-up'));
const Award = lazy(() => import('lucide-react/dist/esm/icons/award'));
const Shield = lazy(() => import('lucide-react/dist/esm/icons/shield'));
const Linkedin = lazy(() => import('lucide-react/dist/esm/icons/linkedin'));
const Twitter = lazy(() => import('lucide-react/dist/esm/icons/twitter'));
const Instagram = lazy(() => import('lucide-react/dist/esm/icons/instagram'));
const Heart = lazy(() => import('lucide-react/dist/esm/icons/heart'));
const UserCheck = lazy(() => import('lucide-react/dist/esm/icons/user-check'));
const Star = lazy(() => import('lucide-react/dist/esm/icons/star'));


const CountUp = lazy(() => import("react-countup"));
import { useInView } from "react-intersection-observer";

const criticalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
  
  * { 
    font-display: swap !important;
  }
  
  .lcp-heading {
    font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    font-weight: 900;
    opacity: 1;
    visibility: visible;
  }
  
  .font-loaded .lcp-heading {
    font-family: 'Inter', system-ui, sans-serif;
  }
`;


function LoadingSpinner() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-black to-slate-950">
      <div className="relative">
        <div className="w-12 h-12 border-3 border-green-500/30 border-t-green-400 rounded-full animate-spin"></div>
      </div>
    </div>
  );
}


function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    if (window.innerWidth > 768) {
      const timer = setTimeout(() => setIsVisible(true), 500);
      
      const mouseMove = (e) => {
        if (isVisible) {
          setMousePosition({ x: e.clientX, y: e.clientY });
        }
      };
      
      window.addEventListener("mousemove", mouseMove);
      return () => {
        window.removeEventListener("mousemove", mouseMove);
        clearTimeout(timer);
      };
    }
  }, [isVisible]);
  
  if (!isVisible || window.innerWidth <= 768) return null;
  
  return (
    <motion.div
      className="fixed w-4 h-4 rounded-full bg-green-400/30 pointer-events-none z-50"
      animate={{
        x: mousePosition.x - 8,
        y: mousePosition.y - 8,
      }}
      transition={{ type: "tween", duration: 0.1 }}
    />
  );
}


function ParticleBackground() {
  const [isLoaded, setIsLoaded] = useState(false);
  
  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 1000);
    return () => clearTimeout(timer);
  }, []);
  
  if (!isLoaded) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-green-500/5 via-blue-500/2 to-purple-500/5" />
    );
  }
  
  const particles = Array.from({ length: 15 });
  
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {particles.map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-green-400/20"
          initial={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
          }}
          animate={{
            y: [null, Math.random() * -50],
          }}
          transition={{
            duration: Math.random() * 20 + 20,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}


const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.4 }
  }
};

function Navbar({ dark, setDark }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    
    checkMobile();
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", checkMobile);
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", checkMobile);
    };
  }, []);
  
  useEffect(() => {
  
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);
  
  const handleCompanyLogin = () => {
    alert("Company Login - Redirecting to login portal...");
    setMobileMenuOpen(false);
  };
  
  const handleEarnNow = () => {
    alert("Starting your earning journey! Fill out your profile to get started.");
    setMobileMenuOpen(false);
  };
  
  const navItems = ["Home", "Teen", "Company", "Success", "FAQ"];
  
  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.4 }}
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled 
            ? "bg-black/95 backdrop-blur-lg py-2 border-b border-green-500/20" 
            : "bg-transparent py-3"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="flex items-center gap-2"
            >
              <div className="relative">
                <Suspense fallback={<div className="w-6 h-6 bg-green-400 rounded-full" />}>
                  <Rocket className="text-green-400" size={24} />
                </Suspense>
              </div>
              <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-green-400 to-emerald-300 bg-clip-text text-transparent">
                Funngro
              </h1>
              <Suspense fallback={null}>
                <Sparkles className="text-yellow-400 hidden sm:block" size={14} />
              </Suspense>
            </motion.div>
            
            <div className="hidden lg:flex items-center gap-6">
              {navItems.map((item) => (
                <motion.div
                  key={item}
                  whileHover={{ y: -1 }}
                >
                  <Link 
                    to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                    className="relative px-3 py-2 group"
                  >
                    <span className="text-gray-300 text-sm group-hover:text-green-400 transition-colors">
                      {item}
                    </span>
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-green-400 group-hover:w-full transition-all duration-300" />
                  </Link>
                </motion.div>
              ))}
              
              <div className="flex items-center gap-4 ml-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setDark(!dark)}
                  className="p-2 rounded-xl bg-black/50 hover:bg-slate-800 transition-all"
                  aria-label="Toggle theme"
                >
                  <Suspense fallback={<div className="w-5 h-5 bg-gray-400 rounded-full" />}>
                    {dark ? (
                      <Sun className="text-yellow-400" size={18} />
                    ) : (
                      <Moon className="text-purple-400" size={18} />
                    )}
                  </Suspense>
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleCompanyLogin}
                  className="px-4 py-2 rounded-full border border-green-400 text-green-400 hover:bg-green-400/10 transition-all text-sm hidden xl:flex items-center gap-2"
                >
                  <Suspense fallback={<div className="w-4 h-4" />}>
                    <Building2 size={14} />
                  </Suspense>
                  Company Login
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleEarnNow}
                  className="px-6 py-3 rounded-full bg-gradient-to-r from-green-500 to-emerald-400 text-black font-semibold flex items-center gap-2"
                >
                  <Suspense fallback={<div className="w-4 h-4 bg-black rounded-full" />}>
                    <Coins size={16} />
                  </Suspense>
                  <span className="hidden sm:inline">Earn Now</span>
                  <span className="sm:hidden">Earn</span>
                </motion.button>
              </div>
            </div>
            
            <div className="flex lg:hidden items-center gap-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleEarnNow}
                className="px-4 py-2 rounded-full bg-gradient-to-r from-green-500 to-emerald-400 text-black font-semibold text-sm"
              >
                Earn
              </motion.button>
              
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg bg-black/50 hover:bg-slate-800 transition-all"
                aria-label="Toggle menu"
              >
                <Suspense fallback={<div className="w-6 h-6" />}>
                  {mobileMenuOpen ? (
                    <X className="text-white" size={24} />
                  ) : (
                    <Menu className="text-white" size={24} />
                  )}
                </Suspense>
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>
      
    
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40 lg:hidden"
              onClick={() => setMobileMenuOpen(false)}
            />
            
            {/* Menu Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed top-0 right-0 h-full w-80 bg-gradient-to-b from-slate-900 to-black z-40 lg:hidden shadow-2xl"
            >
              <div className="flex flex-col h-full">
                {/* Header */}
                <div className="p-6 border-b border-white/10">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Rocket className="text-green-400" size={28} />
                      <h2 className="text-xl font-bold text-white">Funngro</h2>
                    </div>
                    <button
                      onClick={() => setMobileMenuOpen(false)}
                      className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                    >
                      <X className="text-white" size={20} />
                    </button>
                  </div>
                </div>
                
                {/* Menu Items */}
                <div className="flex-1 overflow-y-auto p-6">
                  <div className="space-y-1">
                    {navItems.map((item) => (
                      <motion.div
                        key={item}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Link
                          to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                          className="block py-4 px-4 rounded-xl text-gray-300 hover:text-white hover:bg-white/5 transition-all text-lg"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {item}
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                  
                  <div className="mt-8 pt-8 border-t border-white/10">
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-gray-400">Theme</span>
                      <button
                        onClick={() => setDark(!dark)}
                        className="p-3 rounded-xl bg-black/50 hover:bg-slate-800 transition-all"
                      >
                        {dark ? (
                          <Sun className="text-yellow-400" size={20} />
                        ) : (
                          <Moon className="text-purple-400" size={20} />
                        )}
                      </button>
                    </div>
                    
                    <motion.button
                      whileTap={{ scale: 0.98 }}
                      onClick={handleCompanyLogin}
                      className="w-full py-4 px-6 rounded-xl border border-green-400 text-green-400 hover:bg-green-400/10 transition-all flex items-center justify-center gap-3 mb-4"
                    >
                      <Building2 size={20} />
                      Company Login
                    </motion.button>
                    
                    <motion.button
                      whileTap={{ scale: 0.98 }}
                      onClick={handleEarnNow}
                      className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-green-500 to-emerald-400 text-black font-semibold flex items-center justify-center gap-3"
                    >
                      <Coins size={20} />
                      Start Earning Now
                    </motion.button>
                  </div>
                </div>
                
                {/* Footer */}
                <div className="p-6 border-t border-white/10">
                  <p className="text-gray-500 text-sm text-center">
                    Empowering India's youth
                  </p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

// AnimatedStat Component
function AnimatedStat({ value, label, icon: Icon, duration = 1.5 }) {
  const [shouldCount, setShouldCount] = useState(false);
  const [inViewRef, inView] = useInView && useInView({ triggerOnce: true, threshold: 0.1 });
  
  useEffect(() => {
    if (inView) {
      const timer = setTimeout(() => setShouldCount(true), 500);
      return () => clearTimeout(timer);
    }
  }, [inView]);
  
  return (
    <motion.div
      ref={inViewRef}
      variants={fadeUp}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className="relative p-6 rounded-2xl bg-black/50 backdrop-blur border border-green-500/10"
    >
      <Suspense fallback={<div className="w-8 h-8 bg-green-400/20 rounded-lg mb-3" />}>
        <Icon className="text-green-400 mb-3" size={24} />
      </Suspense>
      <h3 className="text-3xl font-bold text-white mb-1">
        {shouldCount ? (
          <Suspense fallback={<span>0</span>}>
            <CountUp end={value} duration={duration} separator="," />
          </Suspense>
        ) : (
          "0"
        )}+
      </h3>
      <p className="text-gray-400 text-sm">{label}</p>
    </motion.div>
  );
}


function Teen() {
  const [fontsReady, setFontsReady] = useState(false);
  
  useEffect(() => {
    if (document.fonts) {
      document.fonts.ready.then(() => {
        document.documentElement.classList.add('font-loaded');
        setFontsReady(true);
      });
    } else {
      setTimeout(() => {
        document.documentElement.classList.add('font-loaded');
        setFontsReady(true);
      }, 100);
    }
  }, []);
  
  const stats = [
    { value: 10000, label: "Active Teens", icon: Users },
    { value: 5000, label: "Partner Companies", icon: Building2 },
    { value: 30000000, label: "₹ Earned", icon: Coins },
    { value: 12000, label: "Projects Completed", icon: Trophy },
  ];
  
  const domains = [
    { title: "Web Development", icon: Code, description: "Build modern web applications" },
    { title: "Marketing", icon: Target, description: "Digital marketing campaigns" },
    { title: "UI/UX Design", icon: Palette, description: "Create stunning interfaces" },
    { title: "Data Analysis", icon: BarChart, description: "Data insights & visualization" },
    { title: "Content Creation", icon: Globe, description: "Engaging content writing" },
    { title: "Mobile Apps", icon: Globe, description: "iOS & Android development" },
  ];
  
  const processSteps = [
    { title: "Create Profile", description: "Showcase your skills and interests", icon: UserCheck },
    { title: "Get Matched", description: "AI-powered matching with companies", icon: Target },
    { title: "Start Earning", description: "Work on real projects & earn money", icon: Coins },
    { title: "Grow Skills", description: "Learn & upskill with mentorship", icon: TrendingUp },
  ];
  
  const testimonials = [
    { 
      name: "Aarav Sharma", 
      role: "Web Developer Intern", 
      content: "Earned ₹25k in my first month while learning React!",
      avatarColor: "bg-blue-500"
    },
    { 
      name: "Priya Patel", 
      role: "Marketing Intern", 
      content: "Got 3 internship offers through Funngro. Life-changing!",
      avatarColor: "bg-purple-500"
    },
    { 
      name: "Rohan Mehta", 
      role: "UI/UX Designer", 
      content: "Paid internships while in college? Funngro made it possible.",
      avatarColor: "bg-green-500"
    },
  ];
  
  return (
    <>
      <Helmet>
        <title>Paid Internships for Students & Teens | Funngro</title>
        <meta name="description" content="Funngro connects Indian teens (14-22) with real paid internships. Earn while you learn from top companies. No experience required." />
        <meta name="keywords" content="teen internships, paid internships for students, earn while learn, student jobs India, online internships" />
        <meta property="og:title" content="Funngro - Turn Your Skills Into Income" />
        <meta property="og:description" content="India's #1 platform for teen internships. Connect with companies and earn real money." />
        <meta property="og:image" content="https://funngro.com/og-image.jpg" />
        <meta property="og:url" content="https://funngro.com" />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <style>{criticalStyles}</style>
      </Helmet>
      
      {/* Hero Section */}
      <section className="relative min-h-screen pt-20 lg:pt-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 via-blue-500/5 to-purple-500/10" />
        <ParticleBackground />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/30"
              >
                <Suspense fallback={<div className="w-4 h-4 bg-yellow-400 rounded-full" />}>
                  <Sparkles className="text-yellow-400" size={14} />
                </Suspense>
                <span className="text-green-400 text-sm font-medium">India's #1 Teen Earning Platform</span>
              </motion.div>
              
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="lcp-heading text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight mb-6"
              >
                Turn Your <span className="relative inline-block">
                  <span className="bg-gradient-to-r from-green-400 via-emerald-300 to-green-400 bg-clip-text text-transparent">
                    Skills
                  </span>
                  <motion.div
                    className="absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-green-400 to-emerald-300"
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                  />
                </span>{" "}
                Into{" "}
                <span className="bg-gradient-to-r from-yellow-400 via-amber-300 to-yellow-400 bg-clip-text text-transparent">
                  Income
                </span>
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-lg sm:text-xl text-gray-300 mb-8"
              >
                Connect with top companies, work on real projects, and earn while you learn. 
                Join 10,000+ teens already building their future.
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-wrap gap-4"
              >
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="px-6 sm:px-8 py-3 sm:py-4 rounded-full bg-gradient-to-r from-green-500 to-emerald-400 text-black font-bold text-base flex items-center gap-2"
                >
                  <Suspense fallback={<div className="w-5 h-5 bg-black rounded-full animate-pulse" />}>
                    <Zap className="animate-pulse" size={18} />
                  </Suspense>
                  Start Earning Free
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="px-6 py-3 rounded-full border border-green-400 text-green-400 hover:bg-green-400/10 transition-all text-sm"
                >
                  Watch Demo
                </motion.button>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="mt-12 flex items-center gap-6"
              >
                <div className="flex -space-x-3">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-slate-900 bg-gradient-to-br from-green-400 to-emerald-300 flex items-center justify-center">
                      <Suspense fallback={<div className="w-4 h-4 bg-black rounded-full" />}>
                        <Users className="text-black" size={14} />
                      </Suspense>
                    </div>
                  ))}
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Trusted by</p>
                  <p className="text-base sm:text-lg font-semibold">10,000+ Teens & 500+ Companies</p>
                </div>
              </motion.div>
            </div>
            
            {/* Stats Grid */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="grid grid-cols-2 gap-4 sm:gap-6"
            >
              {stats.map((stat, index) => (
                <Suspense key={index} fallback={
                  <div className="p-6 rounded-2xl bg-black/30 animate-pulse">
                    <div className="w-8 h-8 bg-green-400/20 rounded-lg mb-3"></div>
                    <div className="h-8 bg-gray-700 rounded mb-2"></div>
                    <div className="h-4 bg-gray-800 rounded w-3/4"></div>
                  </div>
                }>
                  <AnimatedStat {...stat} />
                </Suspense>
              ))}
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* How it Works */}
      <section className="py-20 lg:py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-20">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              How <span className="text-green-400">Funngro</span> Works
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Simple 4-step process to start earning in just 48 hours
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="relative p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-black border border-green-500/20"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-green-400 text-2xl font-bold">0{index + 1}</span>
                  <Suspense fallback={<div className="w-6 h-6 bg-green-400/30 rounded-full" />}>
                    <step.icon className="text-green-400" size={24} />
                  </Suspense>
                </div>
                <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                <p className="text-gray-400 text-sm">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Domains Section */}
      <section className="py-20 lg:py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-20">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              Explore <span className="text-green-400">Internship</span> Domains
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Choose from 50+ domains and find your perfect match
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {domains.map((domain, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-black border border-green-500/20"
              >
                <Suspense fallback={<div className="w-10 h-10 bg-green-400/20 rounded-lg mb-4" />}>
                  <domain.icon className="text-green-400 mb-4" size={32} />
                </Suspense>
                <h3 className="text-xl font-bold mb-2">{domain.title}</h3>
                <p className="text-gray-400 text-sm mb-4">{domain.description}</p>
                <div className="text-green-400 text-sm font-medium flex items-center gap-1">
                  Explore <ArrowRight size={14} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Testimonials */}
      <section className="py-20 lg:py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-20">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              Success <span className="text-green-400">Stories</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Hear from teens who transformed their lives with Funngro
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-gradient-to-br from-slate-900/50 to-black/50 backdrop-blur border border-white/10"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className={`w-12 h-12 rounded-full ${testimonial.avatarColor} flex items-center justify-center`}>
                    <UserCheck className="text-white" size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold">{testimonial.name}</h4>
                    <p className="text-green-400 text-sm">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-gray-300 italic mb-4 text-sm">"{testimonial.content}"</p>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="text-yellow-400 fill-yellow-400" size={14} />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 lg:py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-green-500/10 via-blue-500/5 to-purple-500/10" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 mb-6 px-6 py-3 rounded-full bg-gradient-to-r from-green-500/20 to-emerald-400/20 border border-green-500/30"
          >
            <Sparkles className="text-yellow-400" size={16} />
            <span className="text-green-400 font-medium">LIMITED TIME OFFER</span>
          </motion.div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Ready to <span className="bg-gradient-to-r from-green-400 to-emerald-300 bg-clip-text text-transparent">
              Launch
            </span> Your Career?
          </h2>
          
          <p className="text-lg text-gray-300 mb-8">
            Join today and get <span className="text-yellow-400 font-bold">₹500 bonus</span> on your first completed project!
          </p>
          
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-4 rounded-full bg-gradient-to-r from-green-500 to-emerald-400 text-black font-bold text-lg flex items-center gap-3 mx-auto"
          >
            <Rocket className="animate-bounce" size={20} />
            Start Your Journey FREE
          </motion.button>
          
          <p className="mt-6 text-gray-400 text-sm flex items-center justify-center gap-2">
            <Shield className="text-green-400" size={14} />
            No credit card required • 100% Secure
          </p>
        </div>
      </section>
    </>
  );
}

 function Company() {
  return (
    <div className="pt-28 min-h-screen relative overflow-hidden">
      {/* FLOATING PARTICLES BACKGROUND */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(35)].map((_, i) => (
          <motion.span
            key={i}
            className="absolute w-1 h-1 rounded-full bg-green-400/40"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              opacity: 0,
            }}
            animate={{
              y: ["0%", "-120%"],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 14 + Math.random() * 10,
              repeat: Infinity,
              delay: Math.random() * 6,
            }}
          />
        ))}
      </div>

      {/* HERO SECTION */}
      <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <span className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-blue-500/10 border border-blue-400/30 text-blue-400 text-sm font-semibold mb-6">
            FOR COMPANIES
          </span>

          <h1 className="text-5xl font-extrabold leading-tight mb-6">
            Hire{" "}
            <span className="relative text-sky-400">
              Smart
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="absolute left-0 -bottom-2 h-[3px] w-full bg-sky-400 origin-left"
              />
            </span>
            <br />
            <span className="text-green-400">Talent</span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-gray-300 text-lg max-w-xl mb-10"
          >
            Access India's largest pool of verified teen talent for internships,
            projects, and full-time roles.{" "}
            <b>40% more cost-effective</b> than traditional hiring.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-wrap gap-4 mb-14"
          >
            <button className="px-8 py-4 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 text-black font-bold shadow-lg">
              Post Internship →
            </button>

            <button className="px-8 py-4 rounded-full border border-blue-400 text-blue-400 hover:bg-blue-400/10 transition">
              Schedule Demo
            </button>
          </motion.div>

          {/* STATS (ANIMATED COUNTS) */}
          <div className="grid grid-cols-3 gap-6 max-w-xl">
            {[
              { value: 40, suffix: "%", label: "Cost Saving" },
              { value: 24, suffix: "h", label: "Avg Hiring Time" },
              { value: 4.8, suffix: "/5", label: "Satisfaction" },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 + i * 0.2 }}
                className="rounded-2xl bg-black/40 border border-white/10 p-5 text-center shadow-xl"
              >
                <p className="text-3xl font-extrabold text-sky-400">
                  <CountUp
                    end={item.value}
                    duration={2.2}
                    decimals={item.value === 4.8 ? 1 : 0}
                  />
                  {item.suffix}
                </p>
                <p className="text-sm text-gray-400 mt-1">{item.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* RIGHT CARD */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          whileHover={{ scale: 1.03 }}
          className="bg-gradient-to-br from-slate-900 to-black rounded-3xl p-8 border border-green-500/20 shadow-2xl"
        >
          <h3 className="text-2xl font-bold mb-6">
            Why Companies Choose{" "}
            <span className="text-green-400">Funngro</span>
          </h3>

          <ul className="space-y-4 text-gray-300">
            {[
              "AI-powered matching algorithm",
              "Pre-vetted & skill-verified talent",
              "Flexible engagement models",
              "Real-time progress tracking",
              "Dedicated success manager",
            ].map((item, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + i * 0.15 }}
                className="flex items-center gap-3"
              >
                <span className="w-6 h-6 rounded-full bg-green-400/20 flex items-center justify-center text-green-400">
                  ✓
                </span>
                {item}
              </motion.li>
            ))}
          </ul>

          <button className="mt-8 w-full py-4 rounded-xl bg-blue-500/20 text-blue-400 font-semibold border border-blue-400/30 hover:bg-blue-500/30 transition">
            Download Case Study
          </button>
        </motion.div>
      </div>
    </div>
  );
}


function Success() {
  return (
    <div className="pt-28 min-h-screen relative overflow-hidden">
      {/* FLOATING PARTICLES */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <motion.span
            key={i}
            className="absolute w-1 h-1 rounded-full bg-green-400/40"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              opacity: 0,
            }}
            animate={{
              y: ["0%", "-100%"],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 12 + Math.random() * 10,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>

      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative text-center mb-20"
      >
        <h1 className="text-5xl font-extrabold mb-4">
          Real{" "}
          <span className="text-green-400 relative">
            Success
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="absolute left-0 -bottom-2 h-[3px] w-full bg-green-400 origin-left"
            />
          </span>{" "}
          Stories
        </h1>

        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          See how teens across India are building real careers and earning while
          learning with Funngro.
        </p>
      </motion.div>

      {/* STATS */}
      <div className="relative max-w-5xl mx-auto px-6 grid md:grid-cols-3 gap-8 mb-24">
        {[
          { value: 50000, suffix: "+", label: "Students Empowered" },
          { value: 3000, suffix: "+", label: "Companies Hiring" },
          { value: 4.8, suffix: "/5", label: "Average Rating" },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + i * 0.2 }}
            className="bg-black/40 border border-white/10 rounded-3xl p-8 text-center shadow-xl"
          >
            <p className="text-4xl font-extrabold text-sky-400">
              <CountUp
                end={stat.value}
                duration={2.5}
                decimals={stat.value === 4.8 ? 1 : 0}
              />
              {stat.suffix}
            </p>
            <p className="text-gray-400 mt-2">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* SUCCESS CARDS */}
      <div className="relative max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-10">
        {[
          {
            name: "Rahul Verma",
            role: "Web Developer",
            earned: "₹45,000",
            duration: "3 months",
            quote: "From zero to hero! Landed a full-time job after my internship.",
          },
          {
            name: "Sneha Joshi",
            role: "UI/UX Designer",
            earned: "₹32,000",
            duration: "2 months",
            quote:
              "Funngro gave me real clients while I was still in college!",
          },
          {
            name: "Arjun Singh",
            role: "Digital Marketer",
            earned: "₹28,000",
            duration: "4 months",
            quote:
              "Paid my college fees with my first internship earnings.",
          },
        ].map((user, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.2 }}
            whileHover={{ scale: 1.04 }}
            className="rounded-3xl bg-gradient-to-br from-slate-900 to-black border border-green-500/20 p-8 shadow-2xl"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-full bg-green-400/20 flex items-center justify-center text-green-400 text-xl">
                👤
              </div>
              <div>
                <h4 className="font-bold text-lg">{user.name}</h4>
                <p className="text-sm text-green-400">{user.role}</p>
              </div>
            </div>

            <p className="text-gray-300 italic mb-6">
              “{user.quote}”
            </p>

            <div className="flex justify-between text-sm text-gray-400">
              <span>
                Earned <b className="text-green-400">{user.earned}</b>
              </span>
              <span>
                Duration <b>{user.duration}</b>
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// FAQ Component
function FAQ() {
  return (
    <div className="pt-20 lg:pt-32 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-center text-3xl sm:text-4xl lg:text-5xl font-bold mb-12">
          Frequently Asked Questions
        </h1>
      </div>
    </div>
  );
}

// Footer Component
function Footer() {
  return (
    <footer className="py-12 border-t border-white/10 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Rocket className="text-green-400" size={24} />
            <h2 className="text-xl font-bold">Funngro</h2>
          </div>
          <p className="text-gray-400 mb-4">
            Empowering teens to build their future through real work experience.
          </p>
          <div className="flex justify-center gap-4 mb-6">
            {[Twitter, Instagram, Linkedin].map((Icon, index) => (
              <a
                key={index}
                href="#"
                className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center hover:bg-green-500/20 transition-colors"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
          <p className="text-gray-500 text-sm">
            © 2025 Funngro Revamp 
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [dark, setDark] = useState(true);
  const [isClient, setIsClient] = useState(false);
  
  useEffect(() => {
    setIsClient(true);
    
    if (document.fonts) {
      document.fonts.ready.then(() => {
        document.documentElement.classList.add('font-loaded');
      });
    }
  }, []);
  
  if (!isClient) {
    return <LoadingSpinner />;
  }
  
  return (
    <HelmetProvider>
      <Router basename="/funngro-revamp">
        <style>{`
          /* Mobile optimization */
          @media (max-width: 640px) {
            .text-4xl { font-size: 2rem; }
            .text-5xl { font-size: 2.25rem; }
            .text-6xl { font-size: 2.5rem; }
          }
          
          /* Prevent layout shifts */
          html {
            scroll-behavior: smooth;
          }
        `}</style>
        
        <div
          className={`${dark ? "bg-gradient-to-br from-slate-950 via-black to-slate-950" : "bg-gradient-to-br from-white to-green-50"} min-h-screen text-white transition-colors duration-500 overflow-x-hidden`}
        >
          <CustomCursor />
          <Navbar dark={dark} setDark={setDark} />
          
          <Suspense fallback={<LoadingSpinner />}>
            <Routes>
              <Route path="/" element={<Teen />} />
              <Route path="/teen" element={<Teen />} />
              <Route path="/company" element={<Company />} />
              <Route path="/success" element={<Success />} />
              <Route path="/faq" element={<FAQ />} />
            </Routes>
          </Suspense>
          
          <Footer />
        </div>
      </Router>
    </HelmetProvider>
  );
      }
