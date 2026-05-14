import { GraduationCap, Clock, Video, Award, Cpu, Users } from 'lucide-react';

const features = [
  {
    icon: GraduationCap,
    title: 'Expert Mentors',
    desc: 'Learn directly from industry professionals with 10+ years of hands-on experience at top-tier companies.',
    gradient: 'from-blue-500 to-blue-700',
    glow: 'shadow-blue-200',
  },
  {
    icon: Clock,
    title: 'Flexible Learning',
    desc: 'Study at your own pace with lifetime course access, downloadable resources, and offline viewing.',
    gradient: 'from-teal-500 to-teal-700',
    glow: 'shadow-teal-200',
  },
  {
    icon: Video,
    title: 'Live Interactive Classes',
    desc: 'Join weekly live sessions with real-time Q&A, breakout rooms, and collaborative problem solving.',
    gradient: 'from-cyan-500 to-cyan-700',
    glow: 'shadow-cyan-200',
  },
  {
    icon: Award,
    title: 'Certifications',
    desc: 'Earn industry-recognized certificates verified on blockchain, shareable on LinkedIn and portfolios.',
    gradient: 'from-amber-500 to-orange-600',
    glow: 'shadow-amber-200',
  },
  {
    icon: Cpu,
    title: 'AI-Based Recommendations',
    desc: 'Our AI engine analyzes your progress and recommends personalized learning paths and resources.',
    gradient: 'from-rose-500 to-rose-700',
    glow: 'shadow-rose-200',
  },
  {
    icon: Users,
    title: 'Community Support',
    desc: 'Access a vibrant global community of 10,000+ learners for peer support, study groups, and networking.',
    gradient: 'from-emerald-500 to-emerald-700',
    glow: 'shadow-emerald-200',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-1/2 left-0 w-64 h-64 rounded-full opacity-5 bg-primary-600 -translate-x-1/2 -translate-y-1/2 blur-3xl" />
      <div className="absolute top-1/4 right-0 w-64 h-64 rounded-full opacity-5 bg-teal-500 translate-x-1/2 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-50 text-primary-600 text-sm font-semibold mb-4 border border-blue-100">
            Why Choose EduNova
          </span>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Everything You Need to{' '}
            <span className="gradient-text">Succeed</span>
          </h2>
          <p className="text-slate-500 text-lg leading-relaxed">
            A complete ecosystem built around your growth — from first lesson to career milestone.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map(({ icon: Icon, title, desc, gradient, glow }) => (
            <div
              key={title}
              className={`relative bg-white rounded-3xl p-8 border border-slate-100 card-hover group shadow-lg ${glow}/20`}
            >
              {/* Icon */}
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center mb-5 shadow-lg ${glow} group-hover:scale-110 transition-transform duration-300`}>
                <Icon className="w-7 h-7 text-white" />
              </div>

              <h3 className="font-display text-xl font-bold text-slate-900 mb-3">{title}</h3>
              <p className="text-slate-500 leading-relaxed text-sm">{desc}</p>

              {/* Hover corner accent */}
              <div className={`absolute top-0 right-0 w-20 h-20 rounded-bl-full opacity-0 group-hover:opacity-5 bg-gradient-to-br ${gradient} transition-opacity duration-300`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
