/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { motion } from "motion/react";
import { 
  CheckCircle, 
  Calendar, 
  ArrowRight, 
  BarChart3, 
  Mail,
  MapPin,
  MessageSquare,
  Phone
} from "lucide-react";
import { AuthModal } from "./components/AuthModals";
import { Logo } from "./components/Logo";
import { RegisterPage } from "./pages/RegisterPage";
import { DashboardPage } from "./pages/DashboardPage";

function LandingPage({ openModal }: { openModal: (type: 'login' | 'register') => void }) {
  return (
    <div className="min-h-screen bg-bg-main font-sans text-primary selection:bg-accent/20 selection:text-primary">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <Logo />
            <span className="text-xl font-bold tracking-tight text-primary">TimeTrack</span>
          </div>
          
          <div className="hidden items-center gap-8 lg:flex">
            {["Home", "Features"].map((item) => (
              <a 
                key={item}
                href={item === "Home" ? "#" : `#${item.toLowerCase()}`} 
                className="text-sm font-semibold text-text-secondary transition-colors hover:text-accent"
              >
                {item}
              </a>
            ))}
            <Link 
              to="/dashboard"
              className="text-sm font-semibold text-text-secondary transition-colors hover:text-accent"
            >
              Dashboard
            </Link>
            <button className="text-sm font-semibold text-text-secondary transition-colors hover:text-accent flex items-center gap-2 cursor-pointer">
              <MessageSquare size={16} />
              Talk to Support
            </button>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => openModal('login')}
              className="rounded-xl border border-accent px-5 py-2 text-sm font-bold text-primary transition-all hover:bg-accent hover:text-white cursor-pointer active:scale-95"
            >
              Login
            </button>
            <Link 
              to="/register"
              className="rounded-xl border border-black bg-white px-5 py-2 text-sm font-bold text-black transition-all hover:bg-black hover:text-white active:scale-95 cursor-pointer"
            >
              Register
            </Link>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative flex min-h-[70vh] flex-col items-center justify-center pt-20">
          <div className="mx-auto max-w-4xl px-6 text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl font-extrabold tracking-tight text-primary sm:text-5xl lg:text-6xl"
            >
              Master Your Schedule with <br />
              TimeTrack
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mx-auto mt-6 max-w-xl text-base font-medium leading-relaxed text-text-secondary sm:text-lg"
            >
              TimeTrack helps students manage assignments and finish tasks on time. 
              Plan smarter, stay consistent, and own your day without the stress.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
            >
              <Link 
                to="/register"
                className="group mb-10 flex w-full items-center justify-center gap-2 rounded-2xl bg-accent px-8 py-4 text-base font-bold text-white shadow-lg shadow-accent/20 transition-all hover:bg-accent/90 active:scale-95 sm:w-auto cursor-pointer"
              >
                Get Started
                <ArrowRight className="transition-transform group-hover:translate-x-1" size={20} />
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 bg-white">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-16 text-center">
              <h2 className="text-3xl font-extrabold tracking-tight text-primary sm:text-4xl">Built for the modern student</h2>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {[
                {
                  icon: <Calendar size={20} />,
                  title: "Smart Calendar",
                  desc: "Visualize your entire semester. Sync classes and deadlines effortlessly with automated reminders."
                },
                {
                  icon: <CheckCircle size={20} />,
                  title: "Task Management",
                  desc: "Break down massive projects into bite-sized milestones. Track progress with visual heatmaps."
                },
                {
                  icon: <BarChart3 size={20} />,
                  title: "Study Analytics",
                  desc: "Understand your focus patterns. Get insights into when you're most productive and why."
                }
              ].map((feature, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ y: -5 }}
                  className="rounded-2xl border border-slate-100 border-b-4 border-b-accent bg-bg-main p-8 transition-all hover:shadow-lg hover:shadow-accent/5 cursor-pointer"
                >
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-white">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-primary">{feature.title}</h3>
                  <p className="mt-3 text-base font-medium text-text-secondary leading-relaxed">{feature.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-bg-main border-t border-slate-200 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
            <div className="col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <Logo />
                <span className="text-xl font-bold tracking-tight text-primary">TimeTrack</span>
              </div>
              <p className="text-base font-medium text-text-secondary leading-relaxed">
                Empowering students to achieve more with less stress through intelligent time management.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-primary mb-6">Contact Information</h4>
              <ul className="space-y-4 text-sm text-text-secondary">
                <li className="flex items-center gap-3">
                  <Mail size={16} className="text-accent" />
                  <span className="hover:text-primary transition-colors cursor-pointer">support@timetrack.app</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone size={16} className="text-accent" />
                  <span>+1 (555) 123-4567</span>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin size={16} className="text-accent shrink-0" />
                  <span>123 Productivity Lane, San Francisco, CA 94103</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-primary mb-6">Support</h4>
              <ul className="space-y-3 text-sm text-text-secondary">
                <li><button className="hover:text-primary transition-colors cursor-pointer">Help Center</button></li>
                <li><button className="hover:text-primary transition-colors cursor-pointer">Talk to Support</button></li>
                <li><button className="hover:text-primary transition-colors cursor-pointer">Privacy Policy</button></li>
                <li><button className="hover:text-primary transition-colors cursor-pointer">Terms of Service</button></li>
              </ul>
            </div>
          </div>

          <div className="mt-12 border-t border-slate-200 pt-8 text-center">
            <p className="text-xs font-bold text-text-secondary">
              © {new Date().getFullYear()} TimeTrack Inc. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  const [authModal, setAuthModal] = useState<{ isOpen: boolean; type: 'login' | 'register' }>({
    isOpen: false,
    type: 'login',
  });

  const openModal = (type: 'login' | 'register') => {
    setAuthModal({ isOpen: true, type });
  };

  const closeModal = () => {
    setAuthModal(prev => ({ ...prev, isOpen: false }));
  };

  const switchModal = () => {
    setAuthModal(prev => ({
      ...prev,
      type: prev.type === 'login' ? 'register' : 'login',
    }));
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage openModal={openModal} />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
      </Routes>

      <AuthModal
        isOpen={authModal.isOpen}
        onClose={closeModal}
        type={authModal.type}
        onSwitch={switchModal}
      />
    </Router>
  );
}
