import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Terminal, 
  Award, 
  Layers, 
  Users, 
  CheckCircle, 
  ArrowRight, 
  Calendar, 
  BookOpen, 
  ShieldCheck, 
  Cpu,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

interface LandingPageProps {
  onLogin: (role: 'STUDENT' | 'ORGANIZER' | 'ADMIN') => void;
}

export default function LandingPage({ onLogin }: LandingPageProps) {
  // Stateful state for FAQ accordions
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Generate lightweight floating background stars/particles once
  const particles = useMemo(() => {
    return Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      size: Math.random() * 2.5 + 1.2,
      x: Math.random() * 100,
      y: Math.random() * 100,
      duration: Math.random() * 12 + 10,
      delay: Math.random() * -20,
    }));
  }, []);

  // Container variants for staggered entrance animation
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      }
    }
  };

  // Item variants for individual sections sliding up
  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 18 }
    }
  };

  // FAQ mock data array matching original content
  const faqData = [
    {
      id: 1,
      question: "How is attendance verified?",
      answer: "Organizers generate a location-bound QR code check-in during the live session. Students scan this QR code via the interface. The platform cross-references GPS boundaries and time variables to store the log instantly."
    },
    {
      id: 2,
      question: "Are certificates secure and shareable?",
      answer: "Yes. Each certificate is issued with a unique signature hash and a dynamic verification URL. Verified certificates can be published on LinkedIn with a single click."
    },
    {
      id: 3,
      question: "How does the Knowledge Hub (RAG) extract answers?",
      answer: "When organisers upload workshop markdown, slide summaries, or transcripts, the system splits them into indexed chunks. When you use the global query bar, we utilize Gemini to retrieve contextual blocks and generate verified answers."
    }
  ];

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-slate-300 font-sans relative overflow-hidden">
      {/* Dynamic drifting particle background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {particles.map(p => (
          <motion.div
            key={p.id}
            className="absolute rounded-full bg-blue-500/20"
            style={{
              width: p.size,
              height: p.size,
              left: `${p.x}%`,
              top: `${p.y}%`,
            }}
            animate={{
              y: ['0px', '-120px', '0px'],
              x: ['0px', '25px', '0px'],
              opacity: [0.1, 0.7, 0.1],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: p.delay,
            }}
          />
        ))}
      </div>

      {/* Ambient background glows */}
      <div className="absolute top-[-10%] left-[-20%] w-[800px] h-[800px] rounded-full bg-blue-900/10 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-purple-900/10 blur-[120px] pointer-events-none" />
      <div className="absolute top-[40%] left-[30%] w-[500px] h-[500px] rounded-full bg-emerald-900/10 blur-[130px] pointer-events-none" />

      {/* Grid background overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      {/* Top Navbar */}
      <header className="sticky top-0 z-50 bg-[#0A0A0B]/80 backdrop-blur-md border-b border-white/5 py-4 px-6 md:px-12 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: 'spring', stiffness: 120, damping: 15 }}
          className="flex items-center gap-3"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-emerald-500 to-yellow-500 p-[2px]">
            <div className="w-full h-full bg-[#0A0A0B] rounded-[10px] flex items-center justify-center">
              <Cpu className="w-5 h-5 text-blue-400" />
            </div>
          </div>
          <div>
            <h1 className="font-display font-bold text-lg tracking-tight bg-gradient-to-r from-white via-gray-300 to-gray-500 bg-clip-text text-transparent">
              GDGoC Nexus
            </h1>
            <p className="text-[10px] text-blue-400/80 uppercase tracking-widest font-mono font-bold">Community OS</p>
          </div>
        </motion.div>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
          {['features', 'impact', 'faqs'].map((tab) => (
            <motion.a 
              key={tab}
              href={`#${tab}`} 
              whileHover={{ scale: 1.05, y: -1 }}
              className="hover:text-white transition-colors relative py-1 capitalize"
            >
              {tab}
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-blue-500 transition-all group-hover:w-full" />
            </motion.a>
          ))}
        </nav>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: 'spring', stiffness: 120, damping: 15 }}
          className="flex items-center gap-3"
        >
          <button 
            onClick={() => onLogin('STUDENT')}
            className="px-4 py-1.5 rounded-lg border border-white/10 text-xs font-semibold hover:bg-white/5 hover:border-white/20 transition-all cursor-pointer"
          >
            Sign In
          </button>
          <button 
            onClick={() => onLogin('STUDENT')}
            className="px-4 py-1.5 rounded-lg bg-blue-600 text-xs font-semibold text-white hover:bg-blue-500 shadow-lg shadow-blue-500/20 transition-all flex items-center gap-1 cursor-pointer"
          >
            Get Started <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </motion.div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 px-6 pt-20 pb-16 md:pt-32 md:pb-24 max-w-7xl mx-auto flex flex-col items-center text-center">
        <motion.div 
          initial={{ opacity: 0, y: -15, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/5 text-blue-300 text-xs font-medium mb-6 backdrop-blur-sm"
        >
          <Sparkles className="w-3.5 h-3.5 animate-pulse text-emerald-400" />
          Unifying Events, Resources, Certificates & AI Mentorship
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, type: 'spring', stiffness: 80 }}
          className="font-display font-extrabold text-4xl md:text-6xl lg:text-7xl tracking-tight max-w-4xl leading-tight md:leading-none text-white"
        >
          The Community Operating System for <span className="bg-gradient-to-r from-blue-400 via-emerald-400 to-yellow-400 bg-clip-text text-transparent">GDG on Campus</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-6 text-gray-400 text-base md:text-xl max-w-2xl leading-relaxed"
        >
          Say goodbye to fragmented Google Forms, Sheets, Drive Links, and WhatsApp groups. Experience an integrated dashboard designed exclusively for GDGoC chapters.
        </motion.p>

        {/* Demo login gates */}
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4 w-full justify-center max-w-xl z-20"
        >
          <motion.button 
            whileHover={{ scale: 1.025, y: -2, boxShadow: '0 20px 30px rgba(59, 130, 246, 0.2)' }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onLogin('STUDENT')}
            className="w-full sm:w-1/2 py-4 px-6 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 text-xs font-bold text-white shadow-xl shadow-blue-500/10 transition-all cursor-pointer flex items-center justify-center gap-2 border border-white/5"
          >
            Enter Community Student Portal <ArrowRight className="w-4 h-4" />
          </motion.button>
          
          <motion.button 
            whileHover={{ scale: 1.025, y: -2, boxShadow: '0 20px 30px rgba(16, 185, 129, 0.2)' }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onLogin('ORGANIZER')}
            className="w-full sm:w-1/2 py-4 px-6 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-700 text-xs font-bold text-white shadow-xl shadow-emerald-500/10 transition-all cursor-pointer flex items-center justify-center gap-2 border border-white/5"
          >
            Enter as GDGoC Member <ArrowRight className="w-4 h-4" />
          </motion.button>
        </motion.div>

        {/* Floating dashboard mockup preview card with mouse-over 3D hover effects */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.4 }}
          whileHover={{ y: -8, scale: 1.01, boxShadow: '0 30px 60px rgba(59, 130, 246, 0.1)' }}
          className="mt-16 w-full max-w-5xl rounded-2xl border border-white/10 bg-gradient-to-b from-white/10 to-transparent p-1.5 shadow-2xl relative group transition-all duration-300"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-[1px] bg-gradient-to-r from-transparent via-blue-500 to-transparent group-hover:w-72 transition-all duration-500" />
          
          <div className="rounded-xl overflow-hidden glass border border-white/5 relative">
            <div className="bg-slate-900/60 px-4 py-3 border-b border-white/5 flex justify-between items-center text-xs text-gray-400">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                <span className="ml-2 font-mono text-[10px] text-gray-500">gdgoc-nexus.vercel.app/student/dashboard</span>
              </div>
              <div className="flex items-center gap-1.5 font-mono text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                <Terminal className="w-3 h-3 animate-pulse" /> Live Sandbox
              </div>
            </div>
            
            {/* Minimal mockup illustration */}
            <div className="p-8 md:p-12 grid md:grid-cols-3 gap-6 bg-gradient-to-b from-[#111113] to-[#0A0A0B] text-left">
              <div className="md:col-span-2 space-y-6">
                <div className="h-44 rounded-xl border border-white/10 bg-white/[0.01] p-6 relative overflow-hidden group/card hover:border-white/20 transition-all">
                  <div className="absolute right-4 top-4 bg-emerald-500/20 text-emerald-400 text-xs px-2.5 py-1 rounded-full font-bold">COMPLETED</div>
                  <h3 className="font-display font-bold text-lg text-white">GenAI Bootcamp: From Prompts to Production</h3>
                  <p className="text-xs text-gray-400 mt-2 line-clamp-2 max-w-md">Build server-side LLM proxies using the @google/genai SDK, structure robust JSON templates, and configure search grounding.</p>
                  <div className="flex gap-4 mt-6">
                    <span className="text-xs font-mono text-gray-400">📅 July 10, 2026</span>
                    <span className="text-xs font-mono text-gray-400">📍 Main Auditorium</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="border border-white/5 bg-white/[0.01] p-4 rounded-xl hover:bg-white/[0.02] transition-colors">
                    <div className="text-[10px] font-mono text-gray-400 uppercase">My Completed Certs</div>
                    <div className="text-2xl font-bold font-display mt-1 text-white">1 Active</div>
                    <div className="text-[10px] text-emerald-400 mt-1 flex items-center gap-1">✓ Verified on Blockchain</div>
                  </div>
                  <div className="border border-white/5 bg-white/[0.01] p-4 rounded-xl hover:bg-white/[0.02] transition-colors">
                    <div className="text-[10px] font-mono text-gray-400 uppercase">Contribution Points</div>
                    <div className="text-2xl font-bold font-display mt-1 text-white">350 Pts</div>
                    <div className="text-[10px] text-blue-400 mt-1 flex items-center gap-1">★ Unlocked AI Pioneer Badge</div>
                  </div>
                </div>
              </div>

              <div className="border border-white/5 bg-white/[0.01] p-5 rounded-xl flex flex-col justify-between hover:bg-white/[0.02] transition-colors">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Sparkles className="w-4 h-4 text-emerald-400 animate-pulse" />
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">AI Mentor Advice</span>
                  </div>
                  <p className="text-xs text-gray-300 leading-relaxed font-mono">
                    "Hey Yadi! To complete your GCP Developer goals, register for the GCP & Firebase Hackathon. I can write a boilerplate server with Cloud Run configuration for you."
                  </p>
                </div>
                <div className="mt-4 pt-4 border-t border-white/5">
                  <div className="w-full text-center py-2 bg-white/5 hover:bg-blue-600/20 hover:text-blue-300 text-xs rounded-lg transition-colors font-medium cursor-pointer">Chat with AI Mentor</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Chapters Stats with dynamic hover pops */}
      <section className="border-y border-white/5 bg-white/[0.01] py-12 px-6 relative z-10">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { metric: "1,500+", title: "Active Students", color: "text-white" },
            { metric: "45+", title: "Workshops Run", color: "text-blue-400" },
            { metric: "98%", title: "Attendance Rating", color: "text-emerald-400" },
            { metric: "100%", title: "Verified Digital Certs", color: "text-yellow-500" }
          ].map((stat, i) => (
            <motion.div 
              key={i}
              whileHover={{ scale: 1.05, y: -2 }}
              className="p-4 rounded-xl border border-transparent hover:border-white/5 hover:bg-white/[0.01] transition-all"
            >
              <div className={`text-3xl md:text-5xl font-display font-extrabold ${stat.color}`}>{stat.metric}</div>
              <p className="text-xs text-gray-400 uppercase tracking-widest mt-2">{stat.title}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features Grid with Scroll Reveal Stagger animations */}
      <section id="features" className="py-24 px-6 max-w-7xl mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="font-display font-bold text-3xl md:text-5xl text-white"
          >
            Unifying fragmented platforms
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-gray-400 mt-4"
          >
            One single operating system built to unify all typical community management tools into a fluid, enterprise-grade portal.
          </motion.p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-3 gap-6"
        >
          {[
            {
              icon: <Calendar className="w-5 h-5" />,
              bg: "bg-blue-500/10 text-blue-400",
              title: "Advanced Event Coordinator",
              desc: "Organizers publish events with categories, difficulty scales, Google Meet links, and automated certificate rules with seat limit tracking."
            },
            {
              icon: <Award className="w-5 h-5" />,
              bg: "bg-emerald-500/10 text-emerald-400",
              title: "Auto Certificates Register",
              desc: "Certificates are automatically generated for validated check-ins. Members download signed PDFs and verify authenticity via secure QR checks."
            },
            {
              icon: <Cpu className="w-5 h-5" />,
              bg: "bg-purple-500/10 text-purple-400",
              title: "RAG Intelligent Knowledge Hub",
              desc: "Search through slide decks, GitHub repositories, and session transcripts using a real semantic Retrieval-Augmented Generation query bar."
            },
            {
              icon: <Sparkles className="w-5 h-5" />,
              bg: "bg-yellow-500/10 text-yellow-400",
              title: "AI Personal Mentor",
              desc: "Every member receives an AI partner who matches user skills, completed workshops, and target certifications to output personalized roadmaps."
            },
            {
              icon: <Layers className="w-5 h-5" />,
              bg: "bg-red-500/10 text-red-400",
              title: "QR Location Validation",
              desc: "Avoid attendance check-in spoofing with integrated GPS boundary validations. Check-ins are processed in real-time securely."
            },
            {
              icon: <Users className="w-5 h-5" />,
              bg: "bg-sky-500/10 text-sky-400",
              title: "Gamification Leaderboard",
              desc: "Earn contribution points by answering study materials and checking in. Claim limited chapter badges and unlock ranking tiers."
            }
          ].map((feat, idx) => (
            <motion.div 
              key={idx}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.03, 
                y: -5,
                borderColor: 'rgba(255,255,255,0.12)',
                boxShadow: '0 20px 40px rgba(0,0,0,0.4)' 
              }}
              className="border border-white/5 bg-white/[0.01] p-6 rounded-2xl transition-all cursor-pointer relative overflow-hidden group"
            >
              <div className="absolute top-[-20%] right-[-10%] w-24 h-24 rounded-full bg-white/[0.01] group-hover:bg-blue-500/[0.02] blur-[20px] transition-all" />
              
              <div className={`w-10 h-10 rounded-xl ${feat.bg} flex items-center justify-center mb-4 transition-transform group-hover:scale-110 duration-300`}>
                {feat.icon}
              </div>
              <h3 className="font-display font-bold text-lg text-white group-hover:text-blue-400 transition-colors">{feat.title}</h3>
              <p className="text-xs text-gray-400 mt-2 leading-relaxed">{feat.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Community Impact Testimonials */}
      <section id="impact" className="border-t border-white/5 bg-gradient-to-b from-white/[0.005] to-[#0A0A0B] py-24 px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display font-bold text-3xl md:text-5xl text-white">Loved by GDGoC Leads & Students</h2>
            <p className="text-gray-400 mt-3">Read how Nexus is solving real operational bottlenecks at university chapters globally.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ type: 'spring', stiffness: 80, damping: 15 }}
              whileHover={{ scale: 1.015, y: -2 }}
              className="p-8 rounded-2xl border border-white/5 bg-white/[0.01] relative hover:border-white/10 transition-all"
            >
              <p className="text-gray-300 italic text-sm leading-relaxed relative z-10">
                "We used to spend 10+ hours copying attendance rows, designing certificate PDFs manually in Canva, and sending emails individually. Now, students scan the QR code and their certified credentials appear instantly! Our community engagement shot up by 40%."
              </p>
              <div className="flex items-center gap-3 mt-6">
                <img 
                  className="w-10 h-10 rounded-full object-cover border border-white/10"
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150" 
                  alt="Lead avatar" 
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="text-xs font-bold text-white">Samantha Woo</h4>
                  <p className="text-[10px] text-gray-500">GDGoC Chapter Lead, National Tech University</p>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ type: 'spring', stiffness: 80, damping: 15 }}
              whileHover={{ scale: 1.015, y: -2 }}
              className="p-8 rounded-2xl border border-white/5 bg-white/[0.01] relative hover:border-white/10 transition-all"
            >
              <p className="text-gray-300 italic text-sm leading-relaxed relative z-10">
                "The AI Mentor on GDGoC Nexus is incredible. It analyzed my interest in Cloud Platforms, noticed I checked into the Firebase Bootcamp, and automatically created a custom roadmap Node for dockerized containers. It feels like having a GDE sitting right beside me."
              </p>
              <div className="flex items-center gap-3 mt-6">
                <img 
                  className="w-10 h-10 rounded-full object-cover border border-white/10"
                  src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150" 
                  alt="Student avatar" 
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="text-xs font-bold text-white">Yadi Prasetya</h4>
                  <p className="text-[10px] text-gray-500">Computer Science Student, Indonesia</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Interactive Frequently Asked Questions (Accordions!) */}
      <section id="faqs" className="py-24 px-6 border-t border-white/5 max-w-4xl mx-auto relative z-10">
        <motion.h2 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display font-bold text-2xl md:text-4xl text-center text-white mb-12"
        >
          Frequently Asked Questions
        </motion.h2>
        
        <div className="space-y-4">
          {faqData.map((faq) => {
            const isOpen = openFaq === faq.id;
            return (
              <motion.div 
                key={faq.id} 
                layout
                className={`rounded-xl border transition-all duration-300 ${
                  isOpen 
                    ? 'border-blue-500/30 bg-blue-500/[0.02]' 
                    : 'border-white/5 bg-white/[0.01] hover:border-white/10'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                  className="w-full p-5 flex justify-between items-center text-left text-white text-sm font-display font-semibold cursor-pointer focus:outline-none"
                >
                  <span>{faq.question}</span>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                    className="text-gray-400 shrink-0 ml-4"
                  >
                    {isOpen ? <ChevronUp className="w-4 h-4 text-blue-400" /> : <ChevronDown className="w-4 h-4" />}
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 pt-1 border-t border-white/5 text-xs text-gray-400 leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Landing Footer */}
      <footer className="border-t border-white/5 bg-[#070708] py-12 px-6 md:px-12 text-center text-xs text-gray-500 relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-blue-400" />
            <span className="font-display font-semibold text-white">GDGoC Nexus</span>
          </div>
          <p>© 2026 Google Developer Groups on Campus - Nexus OS. Built for student chapters with Gemini AI.</p>
          <div className="flex gap-4">
            <span className="hover:text-white transition-colors cursor-pointer">Privacy Policy</span>
            <span className="hover:text-white transition-colors cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
