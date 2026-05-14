import { useState } from 'react';
import { GraduationCap, Twitter, Linkedin, Github, Youtube, Instagram, Send, ArrowRight } from 'lucide-react';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Courses', href: '#courses' },
  { label: 'About Us', href: '#about' },
  { label: 'Features', href: '#features' },
  { label: 'Dashboard', href: '#dashboard' },
  { label: 'Contact', href: '#contact' },
];

const courseLinks = [
  'Web Development',
  'Artificial Intelligence',
  'Data Science',
  'Commerce & Finance',
  'Communication Skills',
  'Career Guidance',
];

const legalLinks = [
  'Privacy Policy',
  'Terms of Service',
  'Cookie Policy',
  'Refund Policy',
];

const socials = [
  { icon: Twitter, label: 'Twitter', href: '#' },
  { icon: Linkedin, label: 'LinkedIn', href: '#' },
  { icon: Youtube, label: 'YouTube', href: '#' },
  { icon: Github, label: 'GitHub', href: '#' },
  { icon: Instagram, label: 'Instagram', href: '#' },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="relative" style={{ background: 'linear-gradient(180deg, #0f172a 0%, #1E293B 100%)' }}>
      {/* Top wave */}
      <div className="w-full overflow-hidden leading-none">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 0L1440 0L1440 40C1200 5 900 -5 720 20C540 45 240 5 0 40L0 0Z" fill="white" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-6">
        <div className="grid lg:grid-cols-12 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-5">
            <a href="#home" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center shadow-lg shadow-blue-500/30">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <span className="font-display text-xl font-bold">
                <span className="gradient-text">Edu</span>
                <span className="text-white">Nova</span>
              </span>
            </a>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              Empowering learners worldwide with AI-driven education, expert mentorship, and career-ready skills for the future.
            </p>

            {/* Mini newsletter */}
            <div>
              <p className="text-slate-300 text-sm font-semibold mb-3">Stay in the loop</p>
              {subscribed ? (
                <p className="text-teal-400 text-sm font-medium">Thanks for subscribing!</p>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email..."
                    required
                    className="flex-1 min-w-0 px-4 py-2.5 bg-white/10 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-primary-500 text-sm transition-colors"
                  />
                  <button
                    type="submit"
                    className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center flex-shrink-0 hover:scale-105 transition-transform shadow-lg shadow-blue-500/30"
                  >
                    <Send className="w-4 h-4 text-white" />
                  </button>
                </form>
              )}
            </div>

            {/* Social icons */}
            <div className="flex gap-2.5 pt-1">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-primary-500 hover:bg-primary-500/10 transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} className="text-slate-400 text-sm hover:text-white flex items-center gap-1.5 group transition-colors duration-200">
                    <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div className="lg:col-span-3">
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">Our Courses</h4>
            <ul className="space-y-3">
              {courseLinks.map((label) => (
                <li key={label}>
                  <a href="#courses" className="text-slate-400 text-sm hover:text-white flex items-center gap-1.5 group transition-colors duration-200">
                    <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="lg:col-span-3">
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">Company</h4>
            <ul className="space-y-3">
              {legalLinks.map((label) => (
                <li key={label}>
                  <a href="#" className="text-slate-400 text-sm hover:text-white flex items-center gap-1.5 group transition-colors duration-200">
                    <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-8 p-4 rounded-2xl border border-white/10 bg-white/5">
              <div className="text-xs text-slate-400 mb-1">Trusted by</div>
              <div className="text-2xl font-bold text-white font-display">10,000+</div>
              <div className="text-xs text-slate-400">students worldwide</div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm text-center sm:text-left">
            &copy; {new Date().getFullYear()} EduNova. All rights reserved. Built with passion for learners worldwide.
          </p>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-slate-400 text-xs">All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
