// App.jsx — Enhanced Premium UI with Advanced Animations
import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Code,
  Palette,
  BarChart,
  Moon,
  Sun,
  Users,
  Trophy,
  Sparkles,
  Target,
  Star,
  Zap,
  Globe,
  CheckCircle,
  TrendingUp,
  Award,
  Shield,
  Linkedin,
  Twitter,
  Instagram,
  Heart,
  Rocket,
  Coins,
  Clock,
  UserCheck,
  Building2
} from "lucide-react";
import CountUp  from "react-countup";
import { useInView } from "react-intersection-observer";

// Custom cursor
function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  useEffect(() => {
    const mouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    
    window.addEventListener("mousemove", mouseMove);
    return () => window.removeEventListener("mousemove", mouseMove);
  }, []);
  
  return (
    <>
      <motion.div
        className="fixed w-8 h-8 rounded-full border-2 border-green-400 pointer-events-none z-50"
        animate={{
          x: mousePosition.x - 16,
          y: mousePosition.y - 16,
        }}
        transition={{ type: "spring", stiffness: 500, damping: 28 }}
      />
      <motion.div
        className="fixed w-2 h-2 rounded-full bg-green-400 pointer-events-none z-50"
        animate={{
          x: mousePosition.x - 4,
          y: mousePosition.y - 4,
        }}
        transition={{ type: "spring", stiffness: 1000, damping: 30 }}
      />
    </>
  );
}

function ParticleBackground() {
  const particles = Array.from({ length: 50 });
  
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {particles.map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-green-400/30"
          initial={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
          }}
          animate={{
            y: [null, Math.random() * -100],
            x: [null, Math.random() * 100],
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}


function FloatingElements() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-64 h-64 rounded-full border border-green-400/10"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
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
  hidden: { opacity: 0, y: 60 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { 
      duration: 0.8, 
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.2 
    }
  }
};

const scaleIn = {
  hidden: { scale: 0.8, opacity: 0 },
  visible: { 
    scale: 1, 
    opacity: 1,
    transition: { duration: 0.6, ease: "backOut" }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3
    }
  }
};

function Navbar({ dark, setDark }) {
  const [scrolled, setScrolled] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  
  const handleCompanyLogin = () => {
    alert("Company Login - Redirecting to login portal...");
  
  };
  
  const handleEarnNow = () => {
    alert("Starting your earning journey! Fill out your profile to get started.");
    
  };
  
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled 
          ? "bg-black/90 backdrop-blur-xl py-3 border-b border-green-500/20 shadow-2xl" 
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-3"
        >
          <div className="relative">
            <Rocket className="text-green-400" size={28} />
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-1 border border-green-400/30 rounded-full"
            />
          </div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-green-400 to-emerald-300 bg-clip-text text-transparent">
            Funngro
          </h1>
          <Sparkles className="text-yellow-400" size={16} />
        </motion.div>
        
        <div className="flex gap-8 items-center">
          {["Home", "Teen", "Company", "Success", "FAQ"].map((item) => (
            <motion.div
              key={item}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link 
                to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                className="relative px-3 py-2 group"
              >
                <span className="text-gray-300 group-hover:text-green-400 transition-colors">
                  {item}
                </span>
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-green-400 group-hover:w-full transition-all duration-300" />
              </Link>
            </motion.div>
          ))}
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setDark(!dark)}
            className="p-3 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 hover:from-slate-700 hover:to-slate-800 transition-all shadow-lg"
          >
            {dark ? (
              <Sun className="text-yellow-400" size={20} />
            ) : (
              <Moon className="text-purple-400" size={20} />
            )}
          </motion.button>
          
          <div className="flex gap-4">
            <motion.button
              whileHover={{ scale: 1.05, x: 5 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleCompanyLogin}
              className="px-6 py-3 rounded-full border border-green-400 text-green-400 hover:bg-green-400/10 transition-all group"
            >
              <span className="flex items-center gap-2">
                <Building2 size={18} />
                Company Login
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={16} />
              </span>
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleEarnNow}
              className="px-8 py-3 rounded-full bg-gradient-to-r from-green-500 to-emerald-400 text-black font-semibold flex items-center gap-3 hover:shadow-2xl hover:shadow-green-500/30 transition-all"
            >
              <Coins size={20} />
              Earn Now
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />
            </motion.button>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}


function AnimatedStat({ value, label, icon: Icon, duration = 2.5 }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 });
  
  return (
    <motion.div
      ref={ref}
      variants={scaleIn}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      whileHover={{ scale: 1.08, rotateY: 10 }}
      className="relative p-10 rounded-3xl bg-gradient-to-br from-black/50 to-slate-900/50 backdrop-blur-xl border border-green-500/20 group"
    >
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-green-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <Icon className="text-green-400 mb-4" size={32} />
      <h3 className="text-5xl font-bold text-white mb-2">
        {inView && <CountUp end={value} duration={duration} separator="," />}+
      </h3>
      <p className="text-gray-400 font-medium">{label}</p>
      <motion.div
        className="absolute -top-2 -right-2"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        <Sparkles className="text-yellow-400" size={16} />
      </motion.div>
    </motion.div>
  );
}


function AnimatedCard({ index, title, description, icon: Icon }) {
  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ 
        y: -20,
        scale: 1.02,
        transition: { duration: 0.3 }
      }}
      className="relative p-10 rounded-3xl bg-gradient-to-br from-slate-900 to-black border border-green-500/20 group cursor-pointer"
    >
      <div className="absolute -inset-0.5 bg-gradient-to-r from-green-500 to-emerald-300 rounded-3xl opacity-0 group-hover:opacity-20 blur transition duration-500" />
      <div className="relative">
        <div className="flex items-center justify-between mb-6">
          <span className="text-green-400 text-3xl font-bold">0{index + 1}</span>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          >
            <Icon className="text-green-400" size={28} />
          </motion.div>
        </div>
        <h3 className="text-2xl font-bold mb-4">{title}</h3>
        <p className="text-gray-400">{description}</p>
        <motion.div
          className="mt-6 text-green-400 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity"
          whileHover={{ x: 5 }}
        >
          Explore <ArrowRight size={16} />
        </motion.div>
      </div>
    </motion.div>
  );
}


function TestimonialCard({ name, role, content, avatarColor }) {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      className="p-8 rounded-3xl bg-gradient-to-br from-slate-900/50 to-black/50 backdrop-blur border border-white/10"
    >
      <div className="flex items-center gap-4 mb-6">
        <div className={`w-14 h-14 rounded-full ${avatarColor} flex items-center justify-center`}>
          <UserCheck className="text-white" size={24} />
        </div>
        <div>
          <h4 className="font-semibold text-lg">{name}</h4>
          <p className="text-green-400 text-sm">{role}</p>
        </div>
      </div>
      <p className="text-gray-300 italic mb-6">"{content}"</p>
      <div className="flex gap-1">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="text-yellow-400 fill-yellow-400" size={16} />
        ))}
      </div>
    </motion.div>
  );
}

function Teen() {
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
    { title: "Content Creation", icon: Zap, description: "Engaging content writing" },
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
  <link rel="canonical" href="https://funngro.com" />
</Helmet>


<Helmet>
  <title>Hire Student Interns & Teen Talent | Funngro</title>
  <meta name="description" content="Hire pre-vetted teen talent for internships and projects. 40% more cost-effective than traditional hiring." />
  <meta name="keywords" content="hire students, intern hiring, teen talent, cost-effective hiring, student internships" />
</Helmet>

      {/* Hero Section */}
      <section className="relative min-h-screen pt-32 overflow-hidden">
        <ParticleBackground />
        <FloatingElements />
        
        <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 via-blue-500/5 to-purple-500/10" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-green-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
        
        <div className="relative max-w-7xl mx-auto px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid lg:grid-cols-2 gap-20 items-center"
          >
            <div>
              <motion.div variants={fadeUp} className="inline-flex items-center gap-3 mb-8 px-6 py-3 rounded-full bg-green-500/10 border border-green-500/30">
                <Sparkles className="text-yellow-400" size={18} />
                <span className="text-green-400 font-medium">India's #1 Teen Earning Platform</span>
              </motion.div>
              
              <motion.h1
                variants={fadeUp}
                className="text-7xl font-extrabold leading-tight mb-8"
              >
                Turn Your <span className="relative">
                  <span className="bg-gradient-to-r from-green-400 via-emerald-300 to-green-400 bg-clip-text text-transparent">
                    Skills
                  </span>
                  <motion.div
                    className="absolute -bottom-2 left-0 h-1 bg-gradient-to-r from-green-400 to-emerald-300"
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ delay: 1, duration: 1 }}
                  />
                </span> Into{" "}
                <motion.span
                  className="inline-block"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <span className="bg-gradient-to-r from-yellow-400 via-amber-300 to-yellow-400 bg-clip-text text-transparent">
                    Income
                  </span>
                </motion.span>
              </motion.h1>
              
              <motion.p
                variants={fadeUp}
                className="text-2xl text-gray-300 mb-12 max-w-2xl"
              >
                Connect with top companies, work on real projects, and earn while you learn. 
                Join 10,000+ teens already building their future.
              </motion.p>
              
              <motion.div variants={fadeUp} className="flex flex-wrap gap-6">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-12 py-5 rounded-full bg-gradient-to-r from-green-500 to-emerald-400 text-black font-bold text-lg flex items-center gap-3 hover:shadow-2xl hover:shadow-green-500/40 transition-all"
                >
                  <Zap className="animate-pulse" size={24} />
                  Start Earning Free
                  <ArrowRight className="group-hover:translate-x-2 transition-transform" size={20} />
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-10 py-5 rounded-full border-2 border-green-400 text-green-400 font-semibold hover:bg-green-400/10 transition-all"
                >
                  Watch Demo
                </motion.button>
              </motion.div>
              
              <motion.div variants={fadeUp} className="mt-16 flex items-center gap-8">
                <div className="flex -space-x-4">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="w-12 h-12 rounded-full border-2 border-slate-900 bg-gradient-to-br from-green-400 to-emerald-300 flex items-center justify-center">
                      <Users className="text-black" size={20} />
                    </div>
                  ))}
                </div>
                <div>
                  <p className="text-gray-400">Trusted by</p>
                  <p className="text-xl font-semibold">10,000+ Teens & 500+ Companies</p>
                </div>
              </motion.div>
            </div>
            
            {/* Stats Grid */}
            <motion.div variants={staggerContainer} className="grid grid-cols-2 gap-8">
              {stats.map((stat, index) => (
                <AnimatedStat key={index} {...stat} />
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/20 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-green-400 font-semibold">OUR PROCESS</span>
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            </div>
            <h2 className="text-5xl font-bold mb-6">
              How <span className="text-green-400">Funngro</span> Works
            </h2>
            <p className="text-gray-400 text-xl max-w-2xl mx-auto">
              Simple 4-step process to start earning in just 48 hours
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <AnimatedCard key={index} index={index} {...step} />
            ))}
          </div>
          
          {/* Animated Connecting Line */}
          <motion.div
            className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-green-400/30 to-transparent"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay: 0.5 }}
          />
        </div>
      </section>

      {/* Domains Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-900/30" />
        <div className="relative max-w-7xl mx-auto px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl font-bold mb-6">
              Explore <span className="text-green-400">Internship</span> Domains
            </h2>
            <p className="text-gray-400 text-xl max-w-2xl mx-auto">
              Choose from 50+ domains and find your perfect match
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {domains.map((domain, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ 
                  y: -15,
                  transition: { duration: 0.3 }
                }}
                className="relative group"
              >
                <div className="relative p-10 rounded-3xl bg-gradient-to-br from-slate-900 to-black border border-green-500/20 overflow-hidden">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-green-500 to-emerald-300 rounded-3xl opacity-0 group-hover:opacity-10 blur transition duration-500" />
                  <div className="relative">
                    <motion.div
                      className="mb-6"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                    >
                      <domain.icon className="text-green-400" size={40} />
                    </motion.div>
                    <h3 className="text-2xl font-bold mb-3">{domain.title}</h3>
                    <p className="text-gray-400 mb-6">{domain.description}</p>
                    <motion.div
                      className="inline-flex items-center gap-2 text-green-400 font-medium"
                      whileHover={{ x: 5 }}
                    >
                      Explore Opportunities
                      <ArrowRight size={16} />
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 via-transparent to-purple-500/5" />
        <div className="relative max-w-7xl mx-auto px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl font-bold mb-6">
              Success <span className="text-green-400">Stories</span>
            </h2>
            <p className="text-gray-400 text-xl max-w-2xl mx-auto">
              Hear from teens who transformed their lives with Funngro
            </p>
          </motion.div>
          
          <motion.div
            className="grid md:grid-cols-3 gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {testimonials.map((testimonial, index) => (
              <motion.div key={index} variants={scaleIn}>
                <TestimonialCard {...testimonial} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-green-500/10 via-blue-500/5 to-purple-500/10" />
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative max-w-5xl mx-auto px-8 text-center"
        >
          <div className="inline-flex items-center gap-3 mb-8 px-8 py-4 rounded-full bg-gradient-to-r from-green-500/20 to-emerald-400/20 border border-green-500/30">
            <Sparkles className="text-yellow-400" size={20} />
            <span className="text-green-400 font-semibold">LIMITED TIME OFFER</span>
          </div>
          
          <h2 className="text-6xl font-bold mb-8">
            Ready to <span className="bg-gradient-to-r from-green-400 to-emerald-300 bg-clip-text text-transparent">
              Launch
            </span> Your Career?
          </h2>
          
          <p className="text-2xl text-gray-300 mb-12 max-w-3xl mx-auto">
            Join today and get <span className="text-yellow-400 font-bold">₹500 bonus</span> on your first completed project!
          </p>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-16 py-6 rounded-full bg-gradient-to-r from-green-500 to-emerald-400 text-black font-bold text-xl flex items-center gap-4 mx-auto hover:shadow-2xl hover:shadow-green-500/50 transition-all group"
          >
            <Rocket className="animate-bounce" size={28} />
            Start Your Journey FREE
            <ArrowRight className="group-hover:translate-x-2 transition-transform" size={24} />
          </motion.button>
          
          <p className="mt-8 text-gray-400 flex items-center justify-center gap-2">
            <Shield className="text-green-400" size={18} />
            No credit card required • 100% Secure
          </p>
        </motion.div>
      </section>
    </>
  );
}

function Company() {
  return (
    <div className="pt-32 min-h-screen relative overflow-hidden">
      <ParticleBackground />
      
      <Helmet>
        <title>Hire Student Interns | Funngro</title>
      </Helmet>
      
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-green-500/5 to-purple-500/10" />
      
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative max-w-7xl mx-auto px-8 py-32"
      >
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-3 mb-8 px-6 py-3 rounded-full bg-blue-500/10 border border-blue-500/30"
            >
              <Building2 className="text-blue-400" size={18} />
              <span className="text-blue-400 font-medium">FOR COMPANIES</span>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-7xl font-extrabold leading-tight mb-8"
            >
              Hire <span className="relative">
                <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-400 bg-clip-text text-transparent">
                  Smart
                </span>
                <motion.div
                  className="absolute -bottom-2 left-0 h-1 bg-gradient-to-r from-blue-400 to-cyan-300"
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ delay: 1, duration: 1 }}
                />
              </span>{" "}
              <motion.span
                className="inline-block"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <span className="bg-gradient-to-r from-green-400 to-emerald-300 bg-clip-text text-transparent">
                  Talent
                </span>
              </motion.span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-2xl text-gray-300 mb-12 max-w-2xl"
            >
              Access India's largest pool of verified teen talent for internships, 
              projects, and full-time roles. 40% more cost-effective than traditional hiring.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-6"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-12 py-5 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 text-white font-bold text-lg flex items-center gap-3 hover:shadow-2xl hover:shadow-blue-500/40 transition-all"
              >
                <Target size={24} />
                Post Internship
                <ArrowRight className="group-hover:translate-x-2 transition-transform" size={20} />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 rounded-full border-2 border-blue-400 text-blue-400 font-semibold hover:bg-blue-400/10 transition-all"
              >
                Schedule Demo
              </motion.button>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-16 grid grid-cols-3 gap-8"
            >
              {[
                { value: "40%", label: "Cost Savings" },
                { value: "24h", label: "Avg. Hiring Time" },
                { value: "4.8/5", label: "Satisfaction" },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  className="text-center p-6 rounded-2xl bg-black/50 backdrop-blur border border-white/10"
                >
                  <div className="text-3xl font-bold text-blue-400 mb-2">{stat.value}</div>
                  <div className="text-gray-400 text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="relative p-12 rounded-3xl bg-gradient-to-br from-slate-900 to-black border border-blue-500/20">
              <Award className="text-yellow-400 absolute top-6 right-6" size={32} />
              <h3 className="text-3xl font-bold mb-8">Why Companies Choose Funngro</h3>
              
              {[
                "AI-powered matching algorithm",
                "Pre-vetted & skill-verified talent",
                "Flexible engagement models",
                "Real-time progress tracking",
                "Dedicated success manager",
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="flex items-center gap-4 mb-6"
                >
                  <CheckCircle className="text-green-400" size={24} />
                  <span className="text-lg">{feature}</span>
                </motion.div>
              ))}
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full mt-10 py-4 rounded-xl bg-gradient-to-r from-blue-500/20 to-cyan-400/20 border border-blue-400/30 text-blue-400 font-semibold hover:bg-blue-500/30 transition-all"
              >
                Download Case Study
              </motion.button>
            </div>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
}

function Success() {
  const successStories = [
    {
      name: "Rahul Verma",
      role: "Web Developer",
      earnings: "₹45,000",
      duration: "3 months",
      quote: "From zero to hero! Landed a full-time job after my internship."
    },
    {
      name: "Sneha Joshi",
      role: "UI/UX Designer",
      earnings: "₹32,000",
      duration: "2 months",
      quote: "Funngro gave me real clients while still in college!"
    },
    {
      name: "Arjun Singh",
      role: "Digital Marketer",
      earnings: "₹28,000",
      duration: "4 months",
      quote: "Paid my college fees with my first internship earnings."
    }
  ];

  return (
    <div className="pt-32 min-h-screen relative">
      <Helmet>
        <title>Success Stories | Funngro Teens</title>
        <meta name="description" content="Real success stories of teens who transformed their careers with Funngro internships." />
      </Helmet>
      
      <div className="max-w-7xl mx-auto px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-6xl font-bold mb-6">
            Real <span className="text-green-400">Success</span> Stories
          </h1>
          <p className="text-gray-300 text-xl max-w-3xl mx-auto">
            See how teens across India are building their careers and earning while learning
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {successStories.map((story, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="bg-gradient-to-br from-slate-900 to-black p-8 rounded-3xl border border-green-500/20"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-green-500 to-emerald-400 flex items-center justify-center">
                  <UserCheck size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-bold">{story.name}</h3>
                  <p className="text-green-400">{story.role}</p>
                </div>
              </div>
              <p className="text-gray-300 italic mb-6">"{story.quote}"</p>
              <div className="flex justify-between text-sm">
                <div>
                  <p className="text-gray-400">Earned</p>
                  <p className="text-green-400 font-bold">{story.earnings}</p>
                </div>
                <div>
                  <p className="text-gray-400">Duration</p>
                  <p className="text-green-400 font-bold">{story.duration}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

function FAQ() {
  return (
    <div className="pt-32 min-h-screen">
      <h1 className="text-center text-5xl font-bold">FAQ</h1>
    </div>
  );
}

export default function App() {
  const [dark, setDark] = useState(true);
  
  return (
    <HelmetProvider>
      <Router basename="/funngro-revamp">
        <AnimatePresence>
          <div
            className={`${dark ? "bg-gradient-to-br from-slate-950 via-black to-slate-950" : "bg-gradient-to-br from-white to-green-50"} min-h-screen text-white transition-colors duration-700 overflow-hidden`}
          >
            <CustomCursor />
            <Navbar dark={dark} setDark={setDark} />
            <Routes>
              <Route path="/" element={<Teen />} />
              <Route path="/teen" element={<Teen />} />
              <Route path="/company" element={<Company />} />
              <Route path="/success" element={<Success />} />
              <Route path="/faq" element={<FAQ />} />
            </Routes>
            
            <footer className="relative py-16 border-t border-white/10">
              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
              <div className="relative max-w-7xl mx-auto px-8">
                <div className="grid md:grid-cols-4 gap-12 mb-12">
                  <div>
                    <div className="flex items-center gap-3 mb-6">
                      <Rocket className="text-green-400" size={28} />
                      <h2 className="text-2xl font-bold">Funngro</h2>
                    </div>
                    <p className="text-gray-400 mb-6">
                      Empowering teens to build their future through real work experience.
                    </p>
                    <div className="flex gap-4">
                      {[Twitter, Instagram, Linkedin].map((Icon, index) => (
                        <motion.a
                          key={index}
                          whileHover={{ y: -4 }}
                          href="#"
                          className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center hover:bg-green-500/20 transition-colors"
                        >
                          <Icon size={18} />
                        </motion.a>
                      ))}
                    </div>
                  </div>
                  
                  {["For Teens", "For Companies", "Resources", "Legal"].map((section) => (
                    <div key={section}>
                      <h3 className="font-bold text-lg mb-6">{section}</h3>
                      <ul className="space-y-3">
                        {["Link 1", "Link 2", "Link 3", "Link 4"].map((link) => (
                          <li key={link}>
                            <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">
                              {link}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                
                <div className="pt-8 border-t border-white/10 text-center">
                  <p className="text-gray-400 mb-4">
                    Made with <Heart className="inline text-red-500" size={16} /> for India's youth
                  </p>
                  <p className="text-gray-500">
                    © 2025 Funngro Revamp • Premium React Experience
                  </p>
                </div>
              </div>
            </footer>
          </div>
        </AnimatePresence>
      </Router>
    </HelmetProvider>
  );
}