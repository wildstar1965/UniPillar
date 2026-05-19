/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft,
  ArrowRight,
  BarChart3, 
  Calculator, 
  CheckCircle2,
  ChevronDown,
  ChevronRight, 
  Download,
  Filter,
  FileText, 
  GraduationCap, 
  History, 
  LayoutDashboard, 
  LogOut,
  MessageSquare, 
  Milestone, 
  Search,
  Settings,
  ShieldCheck, 
  Star, 
  Table2, 
  UserCircle,
  Menu,
  X,
  PlusCircle,
  Lightbulb,
  HelpCircle,
  GripVertical
} from 'lucide-react';
import { Page, TOOLS, UPDATES } from './constants';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Close sidebar when clicking nav items on mobile
  const handlePageChange = (page: Page) => {
    setCurrentPage(page);
    if (window.innerWidth < 1024) {
      setIsSidebarOpen(false);
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard': return <Dashboard setCurrentPage={handlePageChange} />;
      case 'predictor': return <Predictor />;
      case 'seat-matrix': return <SeatMatrix />;
      case 'fees': return <FeesCalculator />;
      case 'mentors': return <Mentors />;
      case 'preferences': return <Preferences />;
      case 'profile': return <Profile />;
      case 'elite-hub': return <EliteHub setCurrentPage={handlePageChange} />;
      default: return <Dashboard setCurrentPage={handlePageChange} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-brutal-bg font-body selection:bg-primary selection:text-white">
      {/* Mobile Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-brutal-black/40 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className={`fixed lg:sticky left-0 top-0 h-full bg-brutal-white border-r-2 border-brutal-black transition-all duration-300 z-50 flex flex-col ${isSidebarOpen ? 'w-64 translate-x-0' : 'w-64 -translate-x-full lg:translate-x-0 lg:w-20'}`}>
        <div className="p-6 flex items-center justify-between border-b-2 border-brutal-black h-20">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary rounded brutal-border flex items-center justify-center shrink-0">
               <Star className="text-white w-5 h-5 fill-current" />
            </div>
            {(isSidebarOpen || window.innerWidth < 1024) && <h1 className="font-display font-bold text-xl tracking-tight uppercase">Unipillar</h1>}
          </div>
          <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden p-1 brutal-border hover:bg-gray-50">
            <X size={18} />
          </button>
        </div>

        <nav className="flex-1 p-4 flex flex-col gap-2 overflow-y-auto">
          <NavItem icon={LayoutDashboard} label="Dashboard" active={currentPage === 'dashboard'} onClick={() => handlePageChange('dashboard')} collapsed={!isSidebarOpen && window.innerWidth >= 1024} />
          <NavItem icon={BarChart3} label="Predictor" active={currentPage === 'predictor'} onClick={() => handlePageChange('predictor')} collapsed={!isSidebarOpen && window.innerWidth >= 1024} />
          <NavItem icon={Milestone} label="Preference Order" active={currentPage === 'preferences'} onClick={() => handlePageChange('preferences')} collapsed={!isSidebarOpen && window.innerWidth >= 1024} />
          <NavItem icon={MessageSquare} label="Mentor Insights" active={currentPage === 'mentors'} onClick={() => handlePageChange('mentors')} collapsed={!isSidebarOpen && window.innerWidth >= 1024} />
          <div className="my-4 border-t-2 border-brutal-black/5" />
          <NavItem icon={Star} label="Premium Hub" active={currentPage === 'elite-hub'} onClick={() => handlePageChange('elite-hub')} collapsed={!isSidebarOpen && window.innerWidth >= 1024} highlight />
        </nav>

        <div className="p-4 border-t-2 border-brutal-black bg-brutal-white">
          <NavItem icon={UserCircle} label="Ananya Sharma" active={currentPage === 'profile'} onClick={() => handlePageChange('profile')} collapsed={!isSidebarOpen && window.innerWidth >= 1024} />
          <NavItem icon={LogOut} label="Logout" active={false} onClick={() => {}} collapsed={!isSidebarOpen && window.innerWidth >= 1024} danger />
        </div>
      </aside>

      {/* Main Content Area */}
      <div className={`flex-1 flex flex-col min-h-screen transition-all duration-300`}>
        {/* Header */}
        <header className="h-20 bg-brutal-white border-b-2 border-brutal-black flex items-center justify-between px-8 sticky top-0 z-40">
          <div className="flex items-center gap-4">
            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 brutal-border bg-brutal-white hover:bg-gray-50 lg:flex hidden">
              {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <button className="lg:hidden p-2 brutal-border bg-brutal-white" onClick={() => setIsSidebarOpen(true)}>
              <Menu size={20} />
            </button>
            {currentPage !== 'dashboard' && (
              <button 
                onClick={() => handlePageChange('dashboard')}
                className="hidden sm:flex items-center gap-2 font-display font-bold text-sm uppercase tracking-wider text-brutal-muted hover:text-brutal-black transition-colors"
              >
                <ArrowLeft size={16} /> Back to Dashboard
              </button>
            )}
            {currentPage !== 'dashboard' && (
              <button 
                onClick={() => handlePageChange('dashboard')}
                className="sm:hidden p-2 brutal-border bg-brutal-white font-bold"
              >
                <ArrowLeft size={20} />
              </button>
            )}
          </div>
          
          <div className="flex items-center gap-4 sm:gap-6">
             <div className="hidden sm:flex flex-col items-end">
                <span className="text-sm font-bold">Ananya Sharma</span>
                <span className="text-[10px] text-primary font-bold uppercase tracking-widest">Free Tier</span>
             </div>
             <div className="w-10 h-10 rounded-full brutal-border bg-emerald-50 flex items-center justify-center font-display font-bold text-emerald-600">
                AS
             </div>
          </div>
        </header>

        <main className="p-6 lg:p-12 flex-grow overflow-x-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer setCurrentPage={handlePageChange} />
      </div>
    </div>
  );
}

function Footer({ setCurrentPage }: { setCurrentPage: (p: Page) => void }) {
  return (
    <footer className="bg-brutal-black text-white pt-20 pb-10 px-8 border-t-2 border-brutal-black">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary rounded brutal-border flex items-center justify-center">
                <Star className="text-white w-5 h-5 fill-current" />
              </div>
              <h1 className="font-display font-bold text-2xl tracking-tight uppercase">Unipillar</h1>
            </div>
            <p className="text-brutal-muted text-sm leading-relaxed max-w-xs italic border-l-2 border-primary pl-4">
              "No student should regret a choice made in ignorance. A mistake in counseling is a mistake for life."
            </p>
          </div>

          <div>
             <h4 className="font-display font-bold text-lg mb-6 uppercase tracking-widest">Platform</h4>
             <ul className="space-y-4">
                <li><button onClick={() => setCurrentPage('dashboard')} className="text-brutal-muted hover:text-primary transition-colors text-sm font-bold uppercase">Dashboard</button></li>
                <li><button onClick={() => setCurrentPage('predictor')} className="text-brutal-muted hover:text-primary transition-colors text-sm font-bold uppercase">Predictor</button></li>
                <li><button onClick={() => setCurrentPage('preferences')} className="text-brutal-muted hover:text-primary transition-colors text-sm font-bold uppercase">Preferences</button></li>
             </ul>
          </div>

          <div>
             <h4 className="font-display font-bold text-lg mb-6 uppercase tracking-widest">Resources</h4>
             <ul className="space-y-4">
                <li><button onClick={() => setCurrentPage('mentors')} className="text-brutal-muted hover:text-primary transition-colors text-sm font-bold uppercase">Mentor Insights</button></li>
                <li><button onClick={() => setCurrentPage('seat-matrix')} className="text-brutal-muted hover:text-primary transition-colors text-sm font-bold uppercase">Seat Matrix</button></li>
                <li><button onClick={() => setCurrentPage('fees')} className="text-brutal-muted hover:text-primary transition-colors text-sm font-bold uppercase">Fees Calculator</button></li>
             </ul>
          </div>

          <div className="space-y-6">
             <h4 className="font-display font-bold text-lg uppercase tracking-widest">Connect</h4>
             <div className="flex gap-4">
                <button className="w-10 h-10 brutal-border bg-brutal-white/10 flex items-center justify-center hover:bg-primary transition-all">
                   <Star size={18} />
                </button>
                <button className="w-10 h-10 brutal-border bg-brutal-white/10 flex items-center justify-center hover:bg-primary transition-all">
                   <MessageSquare size={18} />
                </button>
             </div>
             <p className="text-xs text-brutal-muted font-bold tracking-widest uppercase">support@unipillar.com</p>
          </div>
        </div>
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
           <p className="text-[10px] text-brutal-muted font-black uppercase tracking-widest">© 2024 UNIPILLAR EDUCATION. HIGH-STAKES GUIDANCE.</p>
           <div className="flex gap-8 text-[10px] font-black uppercase tracking-widest">
              <a href="#" className="hover:text-primary transition-colors">Privacy</a>
              <a href="#" className="hover:text-primary transition-colors">Terms</a>
           </div>
        </div>
      </div>
    </footer>
  );
}

function EliteHub({ setCurrentPage }: { setCurrentPage: (p: Page) => void }) {
  return (
    <div className="max-w-[1200px] mx-auto space-y-20 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
        {/* Left Column: Value Prop Narrative */}
        <div className="space-y-12 animate-in fade-in slide-in-from-left duration-500">
          <div>
            <h1 className="font-display font-bold text-5xl lg:text-7xl leading-[1.1] mb-6">Absolute<br/>Clarity.</h1>
            <p className="text-xl text-brutal-muted max-w-md">Upgrade to Unipillar Elite to strip away the noise and get direct access to the data and mentors you need to win.</p>
          </div>
          <ul className="space-y-8 text-brutal-black">
            <EliteFeature title="Unlimited Rank Predictions" desc="Run your profile against every college in our database without daily limits or cooling periods." />
            <EliteFeature title="Historical Trend Analytics (5+ Years)" desc="Visualize shifts in opening and closing ranks across half a decade to spot emerging patterns." />
            <EliteFeature title="Priority Chat with Mentors" desc="Direct line to IIT/NIT alumni. Skip the support queue and get your specific doubts resolved instantly." />
            <EliteFeature title="One-click Preference List Export" desc="Generate your optimized JoSAA choice filling list in PDF/Excel format ready for submission." />
            <EliteFeature title="Real-time Seat Vacancy Alerts" desc="Instant notifications on CSAB and spot round vacancies before they become public knowledge." />
          </ul>
        </div>

        {/* Right Column: Pricing & Social Proof */}
        <div className="space-y-12 animate-in fade-in slide-in-from-right duration-500">
          <div className="flex justify-center lg:justify-end lg:sticky lg:top-32">
            <div className="w-full max-w-[400px] bg-brutal-black text-white rounded-lg border-[2px] border-brutal-black shadow-brutal p-8 md:p-10 flex flex-col relative overflow-hidden group">
              <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }} />
              <div className="relative z-10 flex-grow flex flex-col justify-between">
                <div>
                  <div className="inline-block px-3 py-1 bg-white text-brutal-black font-display font-bold text-xs tracking-wider uppercase rounded-full mb-6">
                      Unipillar Elite
                  </div>
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="font-display font-bold text-[80px] md:text-[100px] leading-none tracking-tighter">₹999</span>
                  </div>
                  <span className="text-brutal-muted font-bold text-sm uppercase tracking-wider">For whole counselling cycle</span>
                </div>
                <div className="mt-12 space-y-4">
                  <button className="brutal-button bg-primary text-white w-full py-5 text-xl flex items-center justify-center gap-3">
                    Upgrade Now <ArrowRight size={24} />
                  </button>
                  <p className="text-center text-xs text-brutal-muted font-bold uppercase tracking-widest">One-time payment. Secure checkout.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="bg-brutal-white brutal-border p-10 md:p-16">
        <h2 className="font-display font-bold text-4xl mb-12 text-center underline decoration-primary underline-offset-8">Why Students Choose Unipillar</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Testimonial user="u/jeeadspirant_23" color="bg-orange-500" badge="R" time="2 months ago" body="I almost missed my dream college because of a simple form error in choice filling. I didn't realize the category codes changed. Unipillar's Elite mentor caught it in 10 minutes. Saved my entire year." />
            <Testimonial user="Sahil Verma, NIT Trichy" color="bg-blue-500" badge="S" time="2023 Batch" body="The historical trends tool is the real deal. Everyone told me I wouldn't get Trichy with my rank, but the Unipillar data showed a downward trend for EEE. I trusted the data, and here I am. 100% worth the ₹999." />
            <Testimonial user="Meghna S., IIT Kharagpur" color="bg-purple-500" badge="M" time="2023 Batch" body="Counselling is so stressful when you're doing it alone. Having a mentor from an actual IIT to chat with at 11 PM during choice filling was the sanity check I needed. Don't risk it for a few hundred rupees." />
        </div>
      </section>
    </div>
  );
}

function EliteFeature({ title, desc }: any) {
  return (
    <li className="flex items-start gap-4">
      <CheckCircle2 className="text-primary w-8 h-8 shrink-0 mt-1 fill-primary/10" />
      <div>
        <h3 className="font-display font-bold text-xl mb-1">{title}</h3>
        <p className="text-brutal-muted text-sm font-medium">{desc}</p>
      </div>
    </li>
  );
}

function Testimonial({ user, color, badge, time, body }: any) {
  return (
    <div className="bg-brutal-bg p-6 brutal-border">
      <div className="flex items-center gap-3 mb-4">
        <div className={`w-8 h-8 rounded-full ${color} flex items-center justify-center text-white font-bold text-xs`}>{badge}</div>
        <div className="flex flex-col">
          <span className="text-sm font-bold">{user}</span>
          <span className="text-[10px] text-brutal-muted font-bold uppercase tracking-widest">{time}</span>
        </div>
      </div>
      <p className="text-sm leading-relaxed italic font-medium">{body}</p>
    </div>
  );
}

function NavItem({ icon: Icon, label, active, onClick, collapsed, danger, highlight }: any) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 p-3 transition-all brutal-border shadow-none hover:shadow-brutal hover:-translate-x-1 hover:-translate-y-1 ${active ? 'bg-primary text-white shadow-brutal translate-x-1 translate-y-1' : highlight ? 'text-primary' : danger ? 'text-red-500' : 'bg-brutal-white hover:bg-gray-50'} ${collapsed ? 'justify-center' : ''}`}
    >
      <Icon size={20} className={active ? 'fill-current' : ''} />
      {!collapsed && <span className="font-display font-bold text-sm uppercase tracking-wide">{label}</span>}
    </button>
  );
}

/* --- PAGES --- */

function Dashboard({ setCurrentPage }: { setCurrentPage: (p: Page) => void }) {
  return (
    <div className="max-w-[1200px] mx-auto space-y-12">
      {/* Mission Banner */}
      <section className="brutal-card bg-brutal-black text-white p-10 flex flex-col md:flex-row items-center gap-10 border-none shadow-brutal-lg overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[100px] -mr-32 -mt-32" />
        <div className="flex-1 relative z-10">
          <h3 className="font-display text-primary text-sm font-bold uppercase tracking-[3px] mb-4">Our Mission</h3>
          <p className="font-display text-2xl md:text-4xl font-bold leading-tight">
            "No student should regret a choice made in ignorance. A mistake in counseling is a mistake for life. <span className="text-primary underline decoration-primary/30 underline-offset-8">We ensure you get the seat you deserve.</span>"
          </p>
        </div>
        <div className="hidden lg:block relative z-10">
          <div className="w-24 h-24 rounded-full border-2 border-primary/30 flex items-center justify-center">
            <ShieldCheck className="text-primary w-12 h-12" />
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-12">
        <div className="xl:col-span-2 space-y-12">
          {/* Welcome Header */}
          <section>
            <h2 className="font-display font-bold text-4xl md:text-6xl tracking-tighter">Welcome back, Ananya.</h2>
            <div className="mt-4 flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <p className="text-brutal-muted text-lg font-medium">Your JoSAA counseling journey is currently in the <span className="text-brutal-black font-bold">Free Tier</span>.</p>
            </div>
          </section>

          {/* Premium Highlight */}
          <section className="brutal-card bg-brutal-white p-1 relative border-2 border-brutal-black">
            <div className="absolute top-0 right-0 bg-[#D4AF37] text-white font-display font-bold px-6 py-2 border-l-2 border-b-2 border-brutal-black text-xs tracking-widest uppercase">
              MOST POPULAR
            </div>
            <div className="p-8 md:p-10 flex flex-col md:flex-row items-center gap-10">
              <div className="w-20 h-20 bg-primary/5 brutal-border rounded-2xl flex items-center justify-center shrink-0">
                <Star className="text-primary w-10 h-10" />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h3 className="font-display text-3xl font-bold mb-2">Unipillar Elite Package</h3>
                <p className="text-brutal-muted text-lg mb-6 leading-relaxed">Advanced analytics, direct choice-filling support, and priority mentor access.</p>
                <div className="flex flex-wrap gap-4 items-center justify-center md:justify-start">
                  <div className="flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-lg text-sm font-bold brutal-border">
                    <CheckCircle2 size={16} /> Choice-Filling Support
                  </div>
                  <div className="flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-lg text-sm font-bold brutal-border">
                    <CheckCircle2 size={16} /> Deep Analytics
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-center gap-4 bg-brutal-bg p-6 brutal-border">
                <div className="text-4xl font-display font-bold">₹999<span className="text-sm text-brutal-muted font-body ml-1">/cycle</span></div>
                <button onClick={() => setCurrentPage('elite-hub')} className="brutal-button w-full">Upgrade Now</button>
              </div>
            </div>
          </section>

          {/* Toolbox */}
          <section>
            <h3 className="font-display text-2xl font-bold mb-8 flex items-center gap-3">
              <LayoutDashboard size={24} className="text-primary" /> Counselor's Toolbox
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {TOOLS.map((tool) => (
                <div 
                  key={tool.id} 
                  onClick={() => setCurrentPage(tool.id as Page)}
                  className="brutal-card p-8 flex flex-col justify-between cursor-pointer group h-[260px]"
                >
                  <div>
                    <div className={`${tool.color} ${tool.iconColor} w-14 h-14 rounded-xl brutal-border flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-all`}>
                      <tool.icon size={28} />
                    </div>
                    <h3 className="font-display text-2xl font-bold mb-2">{tool.title}</h3>
                    <p className="text-brutal-muted text-sm leading-relaxed">{tool.description}</p>
                  </div>
                  <div className="mt-8 flex justify-between items-center pt-4 border-t-2 border-dashed border-brutal-black/10">
                    <span className="text-xs font-bold uppercase tracking-widest text-brutal-muted group-hover:text-brutal-black transition-colors">{tool.cta}</span>
                    <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar News */}
        <aside className="xl:col-span-1 border-l-2 border-dashed border-brutal-black/20 xl:pl-12 pt-4">
          <div className="sticky top-32 space-y-12">
            <section>
              <h3 className="font-display text-3xl font-bold flex items-center gap-3 mb-10">
                <div className="w-3 h-3 rounded-full bg-primary animate-pulse" /> Live Updates
              </h3>
              <div className="space-y-8">
                {UPDATES.map((update, i) => (
                  <article key={i} className="group pb-8 border-b-2 border-brutal-black/5 hover:border-primary transition-colors cursor-pointer">
                    <p className="text-xs text-primary tracking-[2px] uppercase font-bold mb-3">{update.date}</p>
                    <h4 className="font-display text-xl font-bold leading-tight group-hover:text-primary transition-colors mb-3">
                      {update.title}
                    </h4>
                    <p className="text-brutal-muted text-sm leading-relaxed">
                      {update.description}
                    </p>
                  </article>
                ))}
              </div>
            </section>

            <div className="p-8 brutal-card bg-primary/5 border-dashed border-primary/40 group">
              <div className="flex items-center gap-3 mb-4">
                <MessageSquare className="text-primary w-8 h-8" />
                <h4 className="font-display text-xl font-bold">Need Help?</h4>
              </div>
              <p className="text-sm text-brutal-muted mb-6 leading-relaxed">Our expert counselors are available 24/7 for JoSAA queries.</p>
              <button className="brutal-button w-full flex items-center justify-center gap-2">
                Chat with Mentor <ArrowRight size={16} className="-rotate-45" />
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Predictor() {
  return (
    <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row h-[calc(100vh-160px)]">
      {/* Left Input (40%) */}
      <div className="w-full lg:w-[40%] bg-brutal-white brutal-border p-10 flex flex-col justify-between shadow-brutal animate-in fade-in slide-in-from-left duration-500">
        <div className="space-y-10">
          <div>
            <h1 className="font-display font-bold text-5xl tracking-tight leading-tight">JoSAA<br/>Predictor</h1>
            <p className="mt-4 text-brutal-muted text-lg">Enter your rank and details to see your admission odds.</p>
          </div>

          <form className="space-y-8">
             <div className="space-y-4">
               <label className="text-xs font-bold uppercase tracking-widest text-brutal-muted">Exam Type</label>
               <div className="grid grid-cols-2 gap-4">
                  <label className="cursor-pointer group">
                    <input type="radio" name="exam" className="hidden peer" defaultChecked />
                    <div className="py-3 text-center brutal-border brutal-card bg-brutal-white peer-checked:bg-primary peer-checked:text-white font-display font-bold text-sm uppercase">JEE Main</div>
                  </label>
                  <label className="cursor-pointer group">
                    <input type="radio" name="exam" className="hidden peer" />
                    <div className="py-3 text-center brutal-border brutal-card bg-brutal-white peer-checked:bg-primary peer-checked:text-white font-display font-bold text-sm uppercase">JEE Advanced</div>
                  </label>
               </div>
             </div>

             <div className="space-y-4">
               <label className="text-xs font-bold uppercase tracking-widest text-brutal-muted">CRL / Category Rank</label>
               <input 
                type="text" 
                placeholder="e.g. 1200" 
                className="w-full text-5xl font-display font-bold border-0 border-b-4 border-brutal-black focus:ring-0 focus:border-primary transition-all pb-2"
              />
             </div>

             <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-brutal-muted">Category</label>
                  <select className="brutal-input text-sm">
                    <option>General</option>
                    <option>OBC-NCL</option>
                    <option>SC</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-brutal-muted">Gender</label>
                  <select className="brutal-input text-sm">
                    <option>Female-Only</option>
                    <option>Gender-Neutral</option>
                  </select>
                </div>
             </div>

             <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-brutal-muted">Preferred Branches</label>
                <select className="brutal-input text-sm">
                   <option>Computer Science</option>
                   <option>Electronics & Comm.</option>
                   <option>Electrical Eng.</option>
                </select>
             </div>
          </form>
        </div>

        <button className="brutal-button w-full mt-10 py-5 text-xl">Analyze JoSAA Options</button>
      </div>

      {/* Right Results (60%) */}
      <div className="flex-1 lg:pl-16 overflow-y-auto no-scrollbar py-10">
        <div className="space-y-16">
          <PredictorGroup title="High Probability (>75%)" color="bg-primary">
            <PredictorCard name="NIT Trichy" branch="CSE (Other State)" prob="94%" cutoff="1,500" />
            <PredictorCard name="COEP Pune" branch="Computer Engineering" prob="89%" cutoff="2,200" />
          </PredictorGroup>

          <PredictorGroup title="Moderate Probability (40-75%)" color="bg-brutal-black">
            <PredictorCard name="IIIT Hyderabad" branch="CSE (B.Tech)" prob="62%" cutoff="1,150" />
            <PredictorCard name="IIT Kharagpur" branch="ECE (4-Year)" prob="48%" cutoff="1,020" />
          </PredictorGroup>

          <PredictorGroup title="Low Probability (<40%)" color="bg-brutal-muted">
            <PredictorCard name="IIT Bombay" branch="CSE" prob="5%" cutoff="67" fade />
            <PredictorCard name="IIT Delhi" branch="CSE" prob="3%" cutoff="118" fade />
          </PredictorGroup>
        </div>
      </div>
    </div>
  );
}

function PredictorGroup({ title, children, color }: any) {
  return (
    <div className="space-y-8">
      <h2 className={`font-display font-bold text-3xl pb-4 border-b-4 border-brutal-black flex items-center justify-between`}>
        {title}
      </h2>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {children}
      </div>
    </div>
  );
}

function PredictorCard({ name, branch, prob, cutoff, fade }: any) {
  return (
    <div className={`brutal-card p-6 flex flex-col justify-between h-[180px] ${fade ? 'opacity-60' : ''}`}>
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-display font-bold text-2xl truncate">{name}</h3>
          <p className="text-brutal-muted text-sm mt-1">{branch}</p>
        </div>
        <div className={`px-4 py-1 brutal-border text-white font-display font-bold text-sm bg-brutal-black`}>
          {prob}
        </div>
      </div>
      <div className="flex justify-between items-end border-t-2 border-brutal-black/5 pt-4">
        <div className="flex items-center gap-2 text-brutal-muted underline decoration-primary font-bold text-[10px] uppercase tracking-widest">
           <History size={14} /> 2023 Cutoff
        </div>
        <span className="font-display font-bold text-2xl">{cutoff}</span>
      </div>
    </div>
  );
}

function SeatMatrix() {
  return (
    <div className="max-w-[1200px] mx-auto space-y-10">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b-4 border-brutal-black">
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 brutal-border bg-primary flex items-center justify-center p-3">
             <Table2 className="text-white w-full h-full" />
          </div>
          <div>
            <h1 className="text-4xl font-black uppercase tracking-tight">Seat Matrix & Ranks</h1>
            <p className="font-bold text-brutal-muted">JoSAA 2024 Counselor • Comprehensive Institutional Data</p>
          </div>
        </div>
        <div className="flex gap-4">
          <button className="brutal-button bg-brutal-white text-brutal-black py-2 px-4 text-sm flex items-center gap-2">
            <Filter size={18} /> FILTER
          </button>
          <button className="brutal-button bg-brutal-black text-white py-2 px-4 text-sm flex items-center gap-2">
            <Download size={18} /> EXPORT PDF
          </button>
        </div>
      </header>

      {/* Tabs */}
      <div className="p-2 bg-brutal-black flex gap-2 overflow-x-auto no-scrollbar">
        {['IITs', 'NITs', 'IIITs', 'GFTIs'].map((tab, i) => (
          <button key={tab} className={`flex-1 py-4 text-xl font-black uppercase brutal-border transition-all ${i === 0 ? 'bg-primary text-white shadow-brutal translate-x-1 translate-y-1' : 'bg-brutal-white hover:bg-gray-50'}`}>
            {tab}
          </button>
        ))}
      </div>

      {/* Profile Info */}
      <div className="brutal-card p-8 flex flex-col md:flex-row gap-8 items-center bg-brutal-white">
        <div className="flex items-center gap-4 shrink-0">
          <div className="w-12 h-12 brutal-border bg-primary-dark flex items-center justify-center">
            <UserCircle className="text-white" />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase text-brutal-muted">Personalize Results</p>
            <h3 className="text-xl font-black uppercase">Your Profile</h3>
          </div>
        </div>
        <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
           <div className="space-y-1">
             <label className="text-[10px] font-black uppercase text-brutal-muted">Category</label>
             <select className="brutal-input text-xs">
               <option>GENERAL</option>
               <option>OBC-NCL</option>
             </select>
           </div>
           <div className="space-y-1">
             <label className="text-[10px] font-black uppercase text-brutal-muted">Gender</label>
             <select className="brutal-input text-xs">
               <option>GENDER-NEUTRAL</option>
               <option>FEMALE-ONLY</option>
             </select>
           </div>
           <div className="space-y-1">
             <label className="text-[10px] font-black uppercase text-brutal-muted">PWD Status</label>
             <select className="brutal-input text-xs">
               <option>NO</option>
               <option>YES</option>
             </select>
           </div>
        </div>
      </div>

      {/* Search */}
      <div className="relative group">
        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-brutal-muted group-focus-within:text-brutal-black transition-colors" />
        <input 
          type="text" 
          placeholder="SEARCH SPECIFIC COLLEGES OR BRANCHES..." 
          className="w-full brutal-card p-6 pl-16 text-xl font-bold uppercase placeholder:text-brutal-muted/40 focus:ring-primary focus:border-primary border-4" 
        />
      </div>

      {/* College Entry */}
      <div className="brutal-card overflow-hidden">
        <div className="p-8 flex justify-between items-center border-b-2 border-brutal-black bg-brutal-white">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 brutal-border bg-brutal-white p-2">
               <ShieldCheck className="w-full h-full text-primary" />
            </div>
            <div>
              <h2 className="text-3xl font-black uppercase leading-none">Indian Institute of Technology Bombay</h2>
              <div className="flex gap-2 mt-2">
                <span className="bg-primary text-white text-[10px] font-black px-2 py-1 brutal-border shadow-brutal translate-x-1 translate-y-1">NIRF #1</span>
                <span className="bg-brutal-bg text-brutal-black text-[10px] font-black px-2 py-1 brutal-border">MUMBAI, MH</span>
              </div>
            </div>
          </div>
          <ChevronDown size={32} />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left font-body">
             <thead>
               <tr className="bg-brutal-bg border-b-2 border-brutal-black">
                 <th className="p-4 font-black uppercase text-xs border-r-2 border-brutal-black">Program Name</th>
                 <th className="p-4 font-black uppercase text-xs border-r-2 border-brutal-black text-center">Seats</th>
                 <th className="p-4 font-black uppercase text-xs border-r-2 border-brutal-black text-center">Op. Rank</th>
                 <th className="p-4 font-black uppercase text-xs border-r-2 border-brutal-black text-center">Cl. Rank</th>
                 <th className="p-4 font-black uppercase text-xs text-center">Avg Pkg</th>
               </tr>
             </thead>
             <tbody className="font-bold">
               <tr className="border-b-2 border-brutal-black hover:bg-primary/5 transition-colors">
                  <td className="p-4 border-r-2 border-brutal-black text-sm uppercase">Computer Science and Engineering (4 Years)</td>
                  <td className="p-4 border-r-2 border-brutal-black text-center">171</td>
                  <td className="p-4 border-r-2 border-brutal-black text-center">1</td>
                  <td className="p-4 border-r-2 border-brutal-black text-center">
                    <span className="bg-primary text-white p-2 brutal-border font-black text-xs shadow-brutal inline-block">67</span>
                  </td>
                  <td className="p-4 text-center text-primary font-black">₹32.5 LPA</td>
               </tr>
               <tr className="hover:bg-primary/5 transition-colors">
                  <td className="p-4 border-r-2 border-brutal-black text-sm uppercase">Electrical Engineering (4 Years)</td>
                  <td className="p-4 border-r-2 border-brutal-black text-center">103</td>
                  <td className="p-4 border-r-2 border-brutal-black text-center">98</td>
                  <td className="p-4 border-r-2 border-brutal-black text-center">
                    <span className="bg-white p-2 brutal-border font-black text-xs shadow-brutal inline-block">481</span>
                  </td>
                  <td className="p-4 text-center text-primary font-black">₹25.8 LPA</td>
               </tr>
             </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function FeesCalculator() {
  return (
    <div className="max-w-[1200px] mx-auto space-y-12">
      <header>
        <h1 className="text-5xl font-black uppercase tracking-tighter leading-none mb-4">Institute Fees <span className="text-primary underline decoration-8 underline-offset-8">Calculator</span></h1>
        <p className="text-lg text-brutal-muted max-w-2xl font-medium">Get an accurate estimate of your semester-wise expenses. Select your institute and academic details to see the breakdown.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <section className="lg:col-span-5 brutal-card p-10 space-y-8">
           <h3 className="text-xl font-black uppercase border-b-4 border-brutal-black pb-2 inline-block">Configurations</h3>
           <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-brutal-muted">1. Select Institute Type</label>
                <div className="flex brutal-border">
                  {['IIT', 'NIT', 'IIIT'].map((t, i) => (
                    <button key={t} className={`flex-1 py-4 font-black transition-colors ${i === 0 ? 'bg-brutal-black text-white' : 'bg-white text-brutal-black border-l-2 border-brutal-black hover:bg-gray-50'}`}>{t}</button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-brutal-muted">2. Institution Name</label>
                <select className="brutal-input font-bold border-2 appearance-none">
                  <option>IIT Bombay (Mumbai)</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-brutal-muted">3. Social Category</label>
                <select className="brutal-input font-bold border-2">
                  <option>General / OBC (Income &gt; 5L)</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-brutal-muted">4. Annual Family Income</label>
                <select className="brutal-input font-bold border-2">
                  <option>Below 1 Lakh</option>
                </select>
              </div>

              <button className="brutal-button w-full text-xl mt-4">Recalculate Estimate</button>
           </div>
        </section>

        <section className="lg:col-span-7 space-y-8">
           <div className="brutal-card bg-primary p-10 text-brutal-black shadow-brutal-lg">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xs font-black uppercase tracking-widest opacity-70">Estimated Total (1st Semester)</h3>
                  <p className="text-6xl font-black mt-2">₹1,24,500</p>
                </div>
                <Calculator size={64} className="opacity-30" />
              </div>
              <div className="mt-8 bg-brutal-white/20 brutal-border border-dashed p-4 font-bold text-sm">
                *This is an estimate based on 2023-24 data. Final fees may vary.
              </div>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <FeeCard title="Tuition & Academic" icon={GraduationCap}>
                 <FeeLine label="Tuition Fee" value="₹1,00,000" />
                 <FeeLine label="Exam Fee" value="₹2,500" />
                 <FeeLine label="Registration" value="₹1,500" />
              </FeeCard>
              <FeeCard title="Hostel & Mess" icon={History}>
                 <FeeLine label="Hostel Rent" value="₹8,000" />
                 <FeeLine label="Mess Advance" value="₹12,000" />
                 <FeeLine label="Water/Elec" value="₹500" />
              </FeeCard>
           </div>
        </section>
      </div>
    </div>
  );
}

function FeeCard({ title, icon: Icon, children }: any) {
  return (
    <div className="brutal-card p-6 space-y-4">
      <h4 className="font-black text-xs uppercase tracking-widest flex items-center gap-2 text-primary">
         <Icon size={18} /> {title}
      </h4>
      <div className="space-y-3 pt-2">
        {children}
      </div>
    </div>
  );
}

function FeeLine({ label, value }: any) {
  return (
    <div className="flex justify-between border-b-2 border-brutal-bg pb-2">
       <span className="text-brutal-muted font-bold text-sm">{label}</span>
       <span className="font-black">{value}</span>
    </div>
  );
}

function Mentors() {
  return (
    <div className="max-w-[900px] mx-auto space-y-12">
      <header>
        <h1 className="text-4xl font-black uppercase mb-2">Mentor Insights</h1>
        <p className="text-brutal-muted font-medium">The definitive knowledge base curated by top IIT/NIT alumni.</p>
      </header>

      <div className="brutal-card p-8 flex flex-col md:flex-row items-center gap-8 bg-brutal-white">
        <div className="w-24 h-24 rounded-full brutal-border bg-gray-200 overflow-hidden shrink-0 grayscale">
          <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop" alt="Mentor" />
        </div>
        <div className="flex-1 space-y-3">
          <div className="inline-block px-3 py-1 bg-primary text-white text-[10px] font-black uppercase tracking-widest">Featured Curator</div>
          <h2 className="text-3xl font-black uppercase">Siddharth M. <span className="text-brutal-muted text-xl italic ml-2">IIT Delhi Alum | CSE</span></h2>
          <p className="text-brutal-muted italic leading-relaxed">"I've analyzed over 500 JoSAA patterns to compile these insights. This covers pivot points where most candidates make avoidable mistakes."</p>
        </div>
      </div>

      <section className="space-y-6">
        <h2 className="font-display font-bold text-3xl flex items-center gap-3">
          <HelpCircle className="text-primary" /> Common Doubts
        </h2>
        <div className="space-y-4">
          <QACard title="Seat vs. Branch: Which to prioritize in top NITs?" answer="For Top 5 NITs, prefer the institute over branch for non-tech roles. For product roles, branch is king." />
          <QACard title="How does the 'Float' option actually work in Round 3?" answer="Floating allows you to keep your current seat while considering higher choices in your list." />
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="font-display font-bold text-3xl flex items-center gap-3">
          <Lightbulb className="text-primary" /> Essential Strategy
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="brutal-card bg-primary/10 p-8 space-y-4">
             <h4 className="font-display font-bold text-xl uppercase">The 70-30 Rule</h4>
             <ul className="space-y-4">
                <li className="flex gap-3 items-start font-bold text-sm">
                   <div className="w-6 h-6 brutal-border bg-primary text-white flex items-center justify-center shrink-0">1</div>
                   70% list for 'Safe' & 'Realistic' choices.
                </li>
                <li className="flex gap-3 items-start font-bold text-sm">
                   <div className="w-6 h-6 brutal-border bg-primary text-white flex items-center justify-center shrink-0">2</div>
                   30% for ambitious 'Dream' institutes.
                </li>
             </ul>
          </div>
          <div className="brutal-card bg-brutal-white p-8 space-y-4">
             <h4 className="font-display font-bold text-xl uppercase">Document Readiness</h4>
             <div className="space-y-4">
                <div className="flex gap-3 items-center font-bold text-sm">
                  <FileText className="text-primary" /> Keep certificates updated post-April 1st.
                </div>
                <div className="flex gap-3 items-center font-bold text-sm">
                  <FileText className="text-primary" /> Use JoSAA prescribed medical format.
                </div>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function QACard({ title, answer }: any) {
  const [open, setOpen] = useState(false);
  return (
    <div className="brutal-card group">
      <button onClick={() => setOpen(!open)} className="w-full p-6 flex justify-between items-center text-left">
        <h4 className="font-bold text-xl">{title}</h4>
        <ChevronDown className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {open && (
           <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
             <div className="px-6 pb-6 pt-2 text-brutal-muted font-bold border-t-2 border-dashed border-brutal-black/5 mt-2 mx-6">
                {answer}
             </div>
           </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Preferences() {
  const [items, setItems] = useState([
    { id: '1', name: 'IIT Bombay', branch: 'Computer Science', match: '98%', rank: 67 },
    { id: '2', name: 'IIT Delhi', branch: 'Computer Science', match: '96%', rank: 118 },
    { id: '3', name: 'IIT Madras', branch: 'Data Science', match: '94%', rank: 450 },
    { id: '4', name: 'IIT Kanpur', branch: 'Mathematics & Computing', match: '92%', rank: 520 },
    { id: '5', name: 'IIT Kharagpur', branch: 'Electronics', match: '90%', rank: 890 },
  ]);

  const moveItem = (index: number, direction: 'up' | 'down') => {
    const newItems = [...items];
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex >= 0 && newIndex < newItems.length) {
      [newItems[index], newItems[newIndex]] = [newItems[newIndex], newItems[index]];
      setItems(newItems);
    }
  };

  return (
    <div className="max-w-[800px] mx-auto space-y-12">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b-4 border-brutal-black">
        <div>
          <h1 className="text-4xl font-black uppercase">Preference Order</h1>
          <p className="text-primary font-black text-xs uppercase tracking-widest mt-1">Smart Choice Filling Assistant</p>
        </div>
        <div className="flex gap-3">
          <button className="brutal-button bg-brutal-white text-brutal-black font-bold text-xs py-2 px-4 flex items-center gap-2">
            <Download size={14} /> EXPORT
          </button>
          <button className="brutal-button bg-brutal-black text-white font-bold text-xs py-2 px-4">
            AUTO-FILL
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between px-4">
            <h3 className="text-[10px] font-black uppercase tracking-[2px] text-brutal-muted">Current Priority List</h3>
            <span className="text-[10px] font-black uppercase text-primary">Saved {items.length} Choices</span>
          </div>
          
          <section className="space-y-4 pb-20">
            <AnimatePresence initial={false}>
              {items.map((item, i) => (
                <motion.div 
                  layout
                  key={item.id} 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="brutal-card p-6 flex items-center gap-4 md:gap-6 group hover:translate-x-1 transition-all bg-brutal-white"
                >
                  <div className="w-10 h-10 rounded brutal-border bg-brutal-bg flex items-center justify-center text-brutal-black font-black shrink-0">
                    {i + 1}
                  </div>
                  
                  <div className="flex flex-col gap-1 shrink-0">
                    <button 
                      onClick={() => moveItem(i, 'up')}
                      disabled={i === 0}
                      className="p-1 hover:text-primary disabled:opacity-30 disabled:hover:text-inherit"
                    >
                      <ChevronDown className="rotate-180" size={18} />
                    </button>
                    <button 
                      onClick={() => moveItem(i, 'down')}
                      disabled={i === items.length - 1}
                      className="p-1 hover:text-primary disabled:opacity-30 disabled:hover:text-inherit"
                    >
                      <ChevronDown size={18} />
                    </button>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 md:gap-3">
                      <h4 className="text-lg md:text-xl font-black uppercase tracking-tight truncate">{item.name}</h4>
                      <span className="bg-primary/10 text-primary text-[10px] font-black px-2 py-0.5 brutal-border hidden sm:block">{item.match} MATCH</span>
                    </div>
                    <p className="text-xs md:text-sm font-bold text-brutal-muted uppercase mt-1 truncate">{item.branch}</p>
                  </div>

                  <div className="hidden md:flex flex-col items-end shrink-0">
                    <p className="text-[10px] font-black uppercase text-brutal-muted">Est. Cutoff</p>
                    <p className="text-lg font-black">{item.rank}</p>
                  </div>

                  <button className="p-2 hover:text-red-500 transition-colors">
                    <X size={18} />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </section>
        </div>

        <aside className="space-y-8">
          <div className="brutal-card p-6 space-y-6 bg-primary/5 border-dashed">
            <h3 className="text-xs font-black uppercase tracking-widest border-b-2 border-brutal-black pb-2">List Insights</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-brutal-muted">Dream Reach</span>
                <span className="text-xs font-black px-2 py-1 bg-purple-100 text-purple-700 brutal-border">20%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-brutal-muted">Safe Bets</span>
                <span className="text-xs font-black px-2 py-1 bg-emerald-100 text-emerald-700 brutal-border">60%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-brutal-muted">Risk Profile</span>
                <span className="text-xs font-black px-2 py-1 bg-orange-100 text-orange-700 brutal-border">MEDIUM</span>
              </div>
            </div>
            <button className="w-full brutal-button text-xs py-3 bg-brutal-black text-white">RE-OPTIMIZE LIST</button>
          </div>

          <div className="brutal-card p-6 space-y-4">
            <h3 className="text-xs font-black uppercase tracking-widest">Add Custom Choice</h3>
            <div className="space-y-3">
              <input type="text" placeholder="College Name..." className="w-full brutal-input text-xs" />
              <input type="text" placeholder="Branch..." className="w-full brutal-input text-xs" />
              <button className="w-full brutal-button py-3 text-xs flex items-center justify-center gap-2">
                <PlusCircle size={14} /> ADD TO LIST
              </button>
            </div>
          </div>
        </aside>
      </div>

      <div className="fixed bottom-12 left-0 right-0 w-full flex justify-center z-50 pointer-events-none px-6">
        <button className="brutal-button py-5 px-12 text-lg md:text-xl shadow-brutal-lg translate-x-1 translate-y-1 pointer-events-auto w-full max-w-sm flex items-center justify-center gap-3">
           FINALIZE & SAVE <CheckCircle2 className="shrink-0" />
        </button>
      </div>
    </div>
  );
}

function Profile() {
  return (
     <div className="max-w-[1000px] mx-auto space-y-12">
        <header className="brutal-card p-10 flex flex-col md:flex-row justify-between items-center bg-brutal-white relative overflow-hidden">
           <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 -mr-16 -mt-16 rounded-full" />
           <div className="flex items-center gap-10 relative z-10">
              <div className="w-28 h-28 brutal-border overflow-hidden bg-primary/10 flex items-center justify-center">
                 <UserCircle size={80} className="text-primary-dark" />
              </div>
              <div className="space-y-2">
                 <h1 className="text-4xl font-black uppercase">Ananya Sharma</h1>
                 <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-black uppercase tracking-wider text-primary">
                    <span>Rank #452</span>
                    <span className="opacity-40">|</span>
                    <span>General</span>
                    <span className="opacity-40">|</span>
                    <span>Maharashtra, IN</span>
                 </div>
              </div>
           </div>
           <button className="brutal-button mt-8 md:mt-0">Edit Profile</button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
           <section className="brutal-card p-8 space-y-6">
              <h3 className="text-xl font-black uppercase border-b-2 border-brutal-black pb-2">Academic Profile</h3>
              <div className="grid grid-cols-1 gap-6">
                 <div>
                    <label className="text-[10px] font-black uppercase text-brutal-muted mb-2 block">Category</label>
                    <select className="brutal-input font-bold">
                       <option>General</option>
                    </select>
                 </div>
                 <div>
                    <label className="text-[10px] font-black uppercase text-brutal-muted mb-2 block">Gender</label>
                    <select className="brutal-input font-bold">
                       <option>Female</option>
                    </select>
                 </div>
                 <div>
                    <label className="text-[10px] font-black uppercase text-brutal-muted mb-2 block">Home State</label>
                    <select className="brutal-input font-bold">
                       <option>Maharashtra</option>
                    </select>
                 </div>
              </div>
           </section>

           <section className="brutal-card p-8 space-y-6">
              <h3 className="text-xl font-black uppercase border-b-2 border-brutal-black pb-2">Account Settings</h3>
              <div className="space-y-4">
                 <div className="p-4 brutal-border bg-brutal-bg flex items-center justify-between group cursor-pointer hover:bg-white transition-colors">
                    <div className="flex items-center gap-4">
                       <ShieldCheck className="text-brutal-muted group-hover:text-primary transition-colors" />
                       <div className="font-bold">Security & 2FA</div>
                    </div>
                    <ChevronRight size={16} />
                 </div>
                 <div className="p-4 brutal-border bg-brutal-bg flex items-center justify-between group cursor-pointer hover:bg-white transition-colors">
                    <div className="flex items-center gap-4">
                       <Settings className="text-brutal-muted group-hover:text-primary transition-colors" />
                       <div className="font-bold">Notifications</div>
                    </div>
                    <ChevronRight size={16} />
                 </div>
              </div>
              <div className="pt-6 mt-6 border-t-2 border-brutal-black flex justify-between items-center">
                 <p className="text-[10px] font-black text-brutal-muted uppercase">Member since May 2024</p>
                 <button className="text-[10px] font-black text-red-600 uppercase hover:underline">Deactivate Account</button>
              </div>
           </section>
        </div>
     </div>
  );
}

