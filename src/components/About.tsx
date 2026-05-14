import { Target, Eye, Zap, Users, CheckCircle2 } from 'lucide-react';

const pillars = [
  {
    icon: Target,
    title: 'Our Mission',
    desc: 'To democratize quality education by providing accessible, affordable, and personalized AI-powered learning experiences that empower every student to reach their full potential.',
    color: 'text-primary-600',
    bg: 'bg-blue-50',
  },
  {
    icon: Eye,
    title: 'Our Vision',
    desc: 'A world where geographical and financial barriers to education are eliminated — where any motivated learner can acquire future-ready skills and build a meaningful career.',
    color: 'text-teal-600',
    bg: 'bg-teal-50',
  },
];

const approaches = [
  'Project-based learning with real-world case studies',
  'AI-curated personalized learning paths',
  'Live mentorship from industry professionals',
  'Peer-to-peer collaborative learning communities',
  'Competency-based progression assessments',
  'Career placement support and networking',
];

export default function About() {
  return (
    <section id="about" className="py-24" style={{ background: 'linear-gradient(160deg, #F8FAFC 0%, #EFF6FF 50%, #F0FDFA 100%)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-teal-50 text-teal-600 text-sm font-semibold mb-4 border border-teal-100">
            About EduNova
          </span>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Redefining <span className="gradient-text">Modern Education</span>
          </h2>
          <p className="text-slate-500 text-lg leading-relaxed">
            We combine the power of artificial intelligence with expert human mentorship to create a uniquely effective and personalized learning journey.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Left: Mission & Vision */}
          <div className="space-y-6">
            {pillars.map(({ icon: Icon, title, desc, color, bg }) => (
              <div key={title} className="glassmorphism rounded-3xl p-8 shadow-lg shadow-slate-100 card-hover">
                <div className={`w-12 h-12 rounded-2xl ${bg} flex items-center justify-center mb-4`}>
                  <Icon className={`w-6 h-6 ${color}`} />
                </div>
                <h3 className="font-display text-xl font-bold text-slate-900 mb-3">{title}</h3>
                <p className="text-slate-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>

          {/* Right: Approach */}
          <div>
            <div className="glassmorphism rounded-3xl p-8 shadow-lg shadow-slate-100 mb-6 card-hover">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 rounded-2xl gradient-primary flex items-center justify-center">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-slate-900">Modern Learning Approach</h3>
                  <p className="text-sm text-slate-400">Practical, skill-based education</p>
                </div>
              </div>
              <ul className="space-y-3">
                {approaches.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-teal-500 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-600 text-sm leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* AI badge card */}
            <div className="relative overflow-hidden rounded-3xl p-8 text-white shadow-2xl shadow-blue-200" style={{ background: 'linear-gradient(135deg, #2563EB, #14B8A6)' }}>
              <div className="absolute top-0 right-0 w-48 h-48 rounded-full opacity-10 bg-white transform translate-x-12 -translate-y-12" />
              <div className="relative">
                <Users className="w-8 h-8 mb-4 opacity-90" />
                <h4 className="font-display text-xl font-bold mb-2">AI-Powered Learning Support</h4>
                <p className="text-blue-100 text-sm leading-relaxed">
                  Our intelligent platform analyzes your learning style, pace, and goals to deliver a curriculum that adapts in real-time — maximizing retention and reducing time to mastery.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
