import React from 'react';
import { motion } from 'motion/react';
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
  Cpu 
} from 'lucide-react';

interface LandingPageProps {
  onLogin: (role: 'STUDENT' | 'ORGANIZER' | 'ADMIN') => void;
}

export default function LandingPage({ onLogin }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-[#0A0A0B] text-slate-300 font-sans relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-[-10%] left-[-20%] w-[800px] h-[800px] rounded-full bg-blue-900/10 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-purple-900/10 blur-[120px] pointer-events-none" />
      <div className="absolute top-[40%] left-[30%] w-[500px] h-[500px] rounded-full bg-emerald-900/10 blur-[130px] pointer-events-none" />

      {/* Grid background overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      {/* Top Navbar */}
      <header className="sticky top-0 z-50 glass border-b border-white/5 py-4 px-6 md:px-12 flex justify-between items-center">
        <div className="flex items-center gap-3">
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
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#impact" className="hover:text-white transition-colors">Impact</a>
          <a href="#faqs" className="hover:text-white transition-colors">FAQs</a>
        </nav>

        <div className="flex items-center gap-3">
          <button 
            onClick={() => onLogin('STUDENT')}
            className="px-4 py-1.5 rounded-lg border border-white/10 text-xs font-semibold hover:bg-white/5 transition-all cursor-pointer"
          >
            Sign In
          </button>
          <button 
            onClick={() => onLogin('STUDENT')}
            className="px-4 py-1.5 rounded-lg bg-blue-600 text-xs font-semibold text-white hover:bg-blue-500 shadow-lg shadow-blue-500/20 transition-all flex items-center gap-1 cursor-pointer"
          >
            Get Started <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative px-6 pt-20 pb-16 md:pt-32 md:pb-24 max-w-7xl mx-auto flex flex-col items-center text-center">
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/5 text-blue-300 text-xs font-medium mb-6"
        >
          <Sparkles className="w-3.5 h-3.5 animate-pulse text-emerald-400" />
          Unifying Events, Resources, Certificates & AI Mentorship
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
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
          className="mt-10 flex flex-col sm:flex-row items-center gap-4 w-full justify-center max-w-xl"
        >
          <button 
            onClick={() => onLogin('STUDENT')}
            className="w-full sm:w-1/2 py-4 px-6 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 text-xs font-bold text-white shadow-xl shadow-blue-500/10 hover:from-blue-500 hover:to-blue-600 transition-all cursor-pointer flex items-center justify-center gap-2 border border-white/5"
          >
            Enter Community Student Portal <ArrowRight className="w-4 h-4" />
          </button>
          <button 
            onClick={() => onLogin('ORGANIZER')}
            className="w-full sm:w-1/2 py-4 px-6 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-700 text-xs font-bold text-white shadow-xl shadow-emerald-500/10 hover:from-emerald-500 hover:to-emerald-600 transition-all cursor-pointer flex items-center justify-center gap-2 border border-white/5"
          >
            Enter as GDGoC Member <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>

        {/* Floating dashboard mockup preview card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mt-16 w-full max-w-5xl rounded-2xl border border-white/10 bg-gradient-to-b from-white/10 to-transparent p-1.5 shadow-2xl shadow-blue-500/5 relative group"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-[1px] bg-gradient-to-r from-transparent via-blue-500 to-transparent" />
          <div className="rounded-xl overflow-hidden glass border border-white/5 relative">
            <div className="bg-slate-900/60 px-4 py-3 border-b border-white/5 flex justify-between items-center text-xs text-gray-400">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                <span className="ml-2 font-mono text-[10px] text-gray-500">gdgoc-nexus.vercel.app/student/dashboard</span>
              </div>
              <div className="flex items-center gap-1.5 font-mono text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                <Terminal className="w-3 h-3" /> Live Sandbox
              </div>
            </div>
            
            {/* Minimal mockup illustration */}
            <div className="p-8 md:p-12 grid md:grid-cols-3 gap-6 bg-gradient-to-b from-[#111113] to-[#0A0A0B] text-left">
              <div className="md:col-span-2 space-y-6">
                <div className="h-44 rounded-xl border border-white/10 bg-white/[0.01] p-6 relative overflow-hidden">
                  <div className="absolute right-4 top-4 bg-emerald-500/20 text-emerald-400 text-xs px-2.5 py-1 rounded-full font-bold">COMPLETED</div>
                  <h3 className="font-display font-bold text-lg text-white">GenAI Bootcamp: From Prompts to Production</h3>
                  <p className="text-xs text-gray-400 mt-2 line-clamp-2 max-w-md">Build server-side LLM proxies using the @google/genai SDK, structure robust JSON templates, and configure search grounding.</p>
                  <div className="flex gap-4 mt-6">
                    <span className="text-xs font-mono text-gray-400">📅 July 10, 2026</span>
                    <span className="text-xs font-mono text-gray-400">📍 Main Auditorium</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="border border-white/5 bg-white/[0.01] p-4 rounded-xl">
                    <div className="text-[10px] font-mono text-gray-400 uppercase">My Completed Certs</div>
                    <div className="text-2xl font-bold font-display mt-1 text-white">1 Active</div>
                    <div className="text-[10px] text-emerald-400 mt-1 flex items-center gap-1">✓ Verified on Blockchain</div>
                  </div>
                  <div className="border border-white/5 bg-white/[0.01] p-4 rounded-xl">
                    <div className="text-[10px] font-mono text-gray-400 uppercase">Contribution Points</div>
                    <div className="text-2xl font-bold font-display mt-1 text-white">350 Pts</div>
                    <div className="text-[10px] text-blue-400 mt-1 flex items-center gap-1">★ Unlocked AI Pioneer Badge</div>
                  </div>
                </div>
              </div>

              <div className="border border-white/5 bg-white/[0.01] p-5 rounded-xl flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Sparkles className="w-4 h-4 text-emerald-400" />
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">AI Mentor Advice</span>
                  </div>
                  <p className="text-xs text-gray-300 leading-relaxed font-mono">
                    "Hey Yadi! To complete your GCP Developer goals, register for the GCP & Firebase Hackathon. I can write a boilerplate server with Cloud Run configuration for you."
                  </p>
                </div>
                <div className="mt-4 pt-4 border-t border-white/5">
                  <div className="w-full text-center py-2 bg-white/5 text-xs rounded-lg hover:bg-white/10 transition-colors font-medium">Chat with AI Mentor</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Chapters Stats */}
      <section className="border-y border-white/5 bg-white/[0.01] py-12 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl md:text-5xl font-display font-extrabold text-white">1,500+</div>
            <p className="text-xs text-gray-400 uppercase tracking-widest mt-2">Active Students</p>
          </div>
          <div>
            <div className="text-3xl md:text-5xl font-display font-extrabold text-blue-400">45+</div>
            <p className="text-xs text-gray-400 uppercase tracking-widest mt-2">Workshops Run</p>
          </div>
          <div>
            <div className="text-3xl md:text-5xl font-display font-extrabold text-emerald-400">98%</div>
            <p className="text-xs text-gray-400 uppercase tracking-widest mt-2">Attendance Rating</p>
          </div>
          <div>
            <div className="text-3xl md:text-5xl font-display font-extrabold text-yellow-500">100%</div>
            <p className="text-xs text-gray-400 uppercase tracking-widest mt-2">Verified Digital Certs</p>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display font-bold text-3xl md:text-5xl text-white">Unifying fragmented platforms</h2>
          <p className="text-gray-400 mt-4">One single operating system built to unify all typical community management tools into a fluid, enterprise-grade portal.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="border border-white/5 bg-white/[0.01] p-6 rounded-2xl hover:border-white/10 transition-all">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 mb-4">
              <Calendar className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-lg text-white">Advanced Event Coordinator</h3>
            <p className="text-xs text-gray-400 mt-2 leading-relaxed">Organizers publish events with categories, difficulty scales, Google Meet links, and automated certificate rules with seat limit tracking.</p>
          </div>

          <div className="border border-white/5 bg-white/[0.01] p-6 rounded-2xl hover:border-white/10 transition-all">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 mb-4">
              <Award className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-lg text-white">Auto Certificates Register</h3>
            <p className="text-xs text-gray-400 mt-2 leading-relaxed">Certificates are automatically generated for validated check-ins. Members download signed PDFs and verify authenticity via secure QR checks.</p>
          </div>

          <div className="border border-white/5 bg-white/[0.01] p-6 rounded-2xl hover:border-white/10 transition-all">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400 mb-4">
              <Cpu className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-lg text-white">RAG Intelligent Knowledge Hub</h3>
            <p className="text-xs text-gray-400 mt-2 leading-relaxed">Search through slide decks, GitHub repositories, and session transcripts using a real semantic Retrieval-Augmented Generation query bar.</p>
          </div>

          <div className="border border-white/5 bg-white/[0.01] p-6 rounded-2xl hover:border-white/10 transition-all">
            <div className="w-10 h-10 rounded-xl bg-yellow-500/10 flex items-center justify-center text-yellow-400 mb-4">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-lg text-white">AI Personal Mentor</h3>
            <p className="text-xs text-gray-400 mt-2 leading-relaxed">Every member receives an AI partner who matches user skills, completed workshops, and target certifications to output personalized roadmaps.</p>
          </div>

          <div className="border border-white/5 bg-white/[0.01] p-6 rounded-2xl hover:border-white/10 transition-all">
            <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center text-red-400 mb-4">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-lg text-white">QR Location Validation</h3>
            <p className="text-xs text-gray-400 mt-2 leading-relaxed">Avoid attendance check-in spoofing with integrated GPS boundary validations. Check-ins are processed in real-time securely.</p>
          </div>

          <div className="border border-white/5 bg-white/[0.01] p-6 rounded-2xl hover:border-white/10 transition-all">
            <div className="w-10 h-10 rounded-xl bg-sky-500/10 flex items-center justify-center text-sky-400 mb-4">
              <Users className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-lg text-white">Gamification Leaderboard</h3>
            <p className="text-xs text-gray-400 mt-2 leading-relaxed">Earn contribution points by answering study materials and checking in. Claim limited chapter badges and unlock ranking tiers.</p>
          </div>
        </div>
      </section>

      {/* Community Impact Testimonials */}
      <section id="impact" className="border-t border-white/5 bg-gradient-to-b from-white/[0.005] to-[#0A0A0B] py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display font-bold text-3xl md:text-5xl text-white">Loved by GDGoC Leads & Students</h2>
            <p className="text-gray-400 mt-3">Read how Nexus is solving real operational bottlenecks at university chapters globally.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-8 rounded-2xl border border-white/5 bg-white/[0.01]">
              <p className="text-gray-300 italic text-sm leading-relaxed">
                "We used to spend 10+ hours copying attendance rows, designing certificate PDFs manually in Canva, and sending emails individually. Now, students scan the QR code and their certified credentials appear instantly! Our community engagement shot up by 40%."
              </p>
              <div className="flex items-center gap-3 mt-6">
                <img 
                  className="w-10 h-10 rounded-full object-cover"
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150" 
                  alt="Lead avatar" 
                />
                <div>
                  <h4 className="text-xs font-bold text-white">Samantha Woo</h4>
                  <p className="text-[10px] text-gray-500">GDGoC Chapter Lead, National Tech University</p>
                </div>
              </div>
            </div>

            <div className="p-8 rounded-2xl border border-white/5 bg-white/[0.01]">
              <p className="text-gray-300 italic text-sm leading-relaxed">
                "The AI Mentor on GDGoC Nexus is incredible. It analyzed my interest in Cloud Platforms, noticed I checked into the Firebase Bootcamp, and automatically created a custom roadmap Node for dockerized containers. It feels like having a GDE sitting right beside me."
              </p>
              <div className="flex items-center gap-3 mt-6">
                <img 
                  className="w-10 h-10 rounded-full object-cover"
                  src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150" 
                  alt="Student avatar" 
                />
                <div>
                  <h4 className="text-xs font-bold text-white">Yadi Prasetya</h4>
                  <p className="text-[10px] text-gray-500">Computer Science Student, Indonesia</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section id="faqs" className="py-24 px-6 border-t border-white/5 max-w-4xl mx-auto">
        <h2 className="font-display font-bold text-2xl md:text-4xl text-center text-white mb-12">Frequently Asked Questions</h2>
        
        <div className="space-y-6">
          <div className="p-5 rounded-xl border border-white/5 bg-white/[0.01]">
            <h4 className="font-display font-semibold text-white text-sm">How is attendance verified?</h4>
            <p className="text-xs text-gray-400 mt-2">Organizers generate a location-bound QR code check-in during the live session. Students scan this QR code via the interface. The platform cross-references GPS boundaries and time variables to store the log instantly.</p>
          </div>

          <div className="p-5 rounded-xl border border-white/5 bg-white/[0.01]">
            <h4 className="font-display font-semibold text-white text-sm">Are certificates secure and shareable?</h4>
            <p className="text-xs text-gray-400 mt-2">Yes. Each certificate is issued with a unique signature hash and a dynamic verification URL. Verified certificates can be published on LinkedIn with a single click.</p>
          </div>

          <div className="p-5 rounded-xl border border-white/5 bg-white/[0.01]">
            <h4 className="font-display font-semibold text-white text-sm">How does the Knowledge Hub (RAG) extract answers?</h4>
            <p className="text-xs text-gray-400 mt-2">When organisers upload workshop markdown, slide summaries, or transcripts, the system splits them into indexed chunks. When you use the global query bar, we utilize Gemini to retrieve contextual blocks and generate verified answers.</p>
          </div>
        </div>
      </section>

      {/* Landing Footer */}
      <footer className="border-t border-white/5 bg-[#070708] py-12 px-6 md:px-12 text-center text-xs text-gray-500">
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
