import { useEffect, useRef, useState } from 'react';
import { Users, BookOpen, GraduationCap, TrendingUp } from 'lucide-react';

const stats = [
  { icon: Users, value: 10000, suffix: '+', label: 'Active Students', color: 'text-primary-600', bg: 'bg-blue-50' },
  { icon: BookOpen, value: 500, suffix: '+', label: 'Expert Courses', color: 'text-teal-600', bg: 'bg-teal-50' },
  { icon: GraduationCap, value: 120, suffix: '+', label: 'Industry Mentors', color: 'text-cyan-600', bg: 'bg-cyan-50' },
  { icon: TrendingUp, value: 95, suffix: '%', label: 'Success Rate', color: 'text-emerald-600', bg: 'bg-emerald-50' },
];

function useCountUp(target: number, duration: number, start: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);

  return count;
}

function StatCard({ icon: Icon, value, suffix, label, color, bg }: (typeof stats)[0]) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const count = useCountUp(value, 2000, visible);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="text-center group">
      <div className={`w-16 h-16 rounded-2xl ${bg} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
        <Icon className={`w-8 h-8 ${color}`} />
      </div>
      <div className="font-display text-4xl lg:text-5xl font-bold text-white mb-2">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="text-blue-100 text-sm font-medium">{label}</div>
    </div>
  );
}

export default function Statistics() {
  return (
    <section className="py-24 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #2563EB, #14B8A6)' }}>
      {/* Background shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-16 -left-16 w-64 h-64 rounded-full bg-white opacity-5" />
        <div className="absolute -bottom-16 -right-16 w-80 h-80 rounded-full bg-white opacity-5" />
        <div className="absolute top-1/2 left-1/2 w-96 h-96 rounded-full bg-white opacity-[0.03] -translate-x-1/2 -translate-y-1/2" />
        {/* Grid dots */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.07]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="dots-white" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="2" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots-white)" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-white mb-4">
            Our Impact in Numbers
          </h2>
          <p className="text-blue-100 text-lg max-w-xl mx-auto">
            Thousands of students have transformed their careers with EduNova. Here's what we've accomplished together.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
