import { useState } from 'react';
import { Mail, Send, CheckCircle2, Sparkles } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail('');
    }
  };

  return (
    <section className="py-24 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #1d4ed8 0%, #14B8A6 100%)' }}>
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white opacity-[0.05] animate-float" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-white opacity-[0.05] animate-float-delayed" />
        <svg className="absolute inset-0 w-full h-full opacity-[0.06]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid-nl" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.5" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-nl)" />
        </svg>
      </div>

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white text-sm font-semibold mb-6">
          <Sparkles className="w-4 h-4" />
          Stay Ahead of the Curve
        </div>

        <h2 className="font-display text-4xl lg:text-5xl font-bold text-white mb-4">
          Get Free Learning Resources
        </h2>
        <p className="text-blue-100 text-lg leading-relaxed mb-10 max-w-xl mx-auto">
          Subscribe to our newsletter for weekly course recommendations, industry insights, career tips, and exclusive learning resources — delivered to your inbox.
        </p>

        {submitted ? (
          <div className="inline-flex items-center gap-3 px-8 py-4 bg-white/20 backdrop-blur-sm rounded-2xl border border-white/30 text-white">
            <CheckCircle2 className="w-6 h-6 text-green-300" />
            <span className="font-semibold">You're subscribed! Welcome to the EduNova community.</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
            <div className="relative flex-1">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                required
                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-white/50 shadow-xl text-base"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-slate-900 text-white font-semibold rounded-2xl hover:bg-slate-800 hover:scale-105 transition-all duration-200 shadow-xl whitespace-nowrap"
            >
              Subscribe
              <Send className="w-4 h-4" />
            </button>
          </form>
        )}

        <p className="text-blue-200 text-sm mt-4">
          Join 10,000+ learners. Unsubscribe anytime. No spam, ever.
        </p>
      </div>
    </section>
  );
}
