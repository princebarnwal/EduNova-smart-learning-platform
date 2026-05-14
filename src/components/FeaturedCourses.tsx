import { useState } from 'react';
import { Code2, Brain, BarChart2, TrendingUp, MessageSquare, Compass, Clock, ArrowRight, Star, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const courses = [
  {
    icon: Code2,
    title: 'Web Development',
    slug: 'web-development',
    desc: 'Master HTML, CSS, JavaScript, React, and Node.js with hands-on projects and real-world applications.',
    duration: '12 Weeks',
    level: 'Beginner to Advanced',
    rating: 4.9,
    students: '2.4K',
    color: 'from-blue-500 to-blue-600',
    bg: 'bg-blue-50',
    iconColor: 'text-blue-600',
  },
  {
    icon: Brain,
    title: 'Artificial Intelligence',
    slug: 'artificial-intelligence',
    desc: 'Explore machine learning, deep learning, NLP, and computer vision with cutting-edge AI tools.',
    duration: '16 Weeks',
    level: 'Intermediate',
    rating: 4.8,
    students: '1.8K',
    color: 'from-teal-500 to-teal-600',
    bg: 'bg-teal-50',
    iconColor: 'text-teal-600',
  },
  {
    icon: BarChart2,
    title: 'Data Science',
    slug: 'data-science',
    desc: 'Learn Python, statistics, data visualization, and predictive modeling for data-driven decisions.',
    duration: '14 Weeks',
    level: 'Intermediate',
    rating: 4.9,
    students: '3.1K',
    color: 'from-cyan-500 to-cyan-600',
    bg: 'bg-cyan-50',
    iconColor: 'text-cyan-600',
  },
  {
    icon: TrendingUp,
    title: 'Commerce & Finance',
    slug: 'commerce-finance',
    desc: 'Understand financial markets, accounting, investment strategies, and modern FinTech innovations.',
    duration: '10 Weeks',
    level: 'All Levels',
    rating: 4.7,
    students: '1.5K',
    color: 'from-emerald-500 to-emerald-600',
    bg: 'bg-emerald-50',
    iconColor: 'text-emerald-600',
  },
  {
    icon: MessageSquare,
    title: 'Communication Skills',
    slug: 'communication-skills',
    desc: 'Build confidence in public speaking, professional writing, negotiation, and leadership communication.',
    duration: '6 Weeks',
    level: 'All Levels',
    rating: 4.8,
    students: '2.9K',
    color: 'from-orange-500 to-orange-600',
    bg: 'bg-orange-50',
    iconColor: 'text-orange-600',
  },
  {
    icon: Compass,
    title: 'Career Guidance',
    slug: 'career-guidance',
    desc: 'Personalized coaching on resume building, interview prep, LinkedIn optimization, and job placement.',
    duration: '8 Weeks',
    level: 'All Levels',
    rating: 4.9,
    students: '4.2K',
    color: 'from-rose-500 to-rose-600',
    bg: 'bg-rose-50',
    iconColor: 'text-rose-600',
  },
];

interface FeaturedCoursesProps {
  onLoginRequired: () => void;
}

export default function FeaturedCourses({ onLoginRequired }: FeaturedCoursesProps) {
  const { user, enrollments, enrollInCourse } = useAuth();
  const [hovered, setHovered] = useState<number | null>(null);
  const [enrolling, setEnrolling] = useState<string | null>(null);
  const [enrolledToast, setEnrolledToast] = useState<string | null>(null);

  const isEnrolled = (slug: string) => enrollments.some((e) => e.course_slug === slug);

  const handleEnroll = async (slug: string, name: string) => {
    if (!user) { onLoginRequired(); return; }
    if (isEnrolled(slug)) return;
    setEnrolling(slug);
    const { error } = await enrollInCourse(slug, name);
    if (!error) {
      setEnrolledToast(name);
      setTimeout(() => setEnrolledToast(null), 3000);
    }
    setEnrolling(null);
  };

  return (
    <section id="courses" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 gradient-primary" />

      {/* Toast */}
      {enrolledToast && (
        <div className="fixed top-24 right-6 z-50 flex items-center gap-2 px-5 py-3 bg-white rounded-xl shadow-2xl border border-emerald-100 animate-fade-in-up">
          <CheckCircle2 className="w-5 h-5 text-emerald-500" />
          <span className="text-sm font-semibold text-slate-800">Enrolled in {enrolledToast}!</span>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-50 text-primary-600 text-sm font-semibold mb-4 border border-blue-100">
            Featured Courses
          </span>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Explore Our <span className="gradient-text">Top Courses</span>
          </h2>
          <p className="text-slate-500 text-lg leading-relaxed">
            Carefully curated programs designed by industry experts to accelerate your career and unlock new opportunities.
          </p>
        </div>

        {/* Course grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {courses.map((course, i) => {
            const Icon = course.icon;
            const enrolled = isEnrolled(course.slug);
            return (
              <div
                key={course.slug}
                className={`relative bg-white rounded-3xl p-7 border border-slate-100 card-hover cursor-pointer group ${
                  hovered === i ? 'shadow-2xl shadow-blue-100' : 'shadow-lg shadow-slate-50'
                }`}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
              >
                {/* Icon */}
                <div className={`w-14 h-14 rounded-2xl ${course.bg} flex items-center justify-center mb-5`}>
                  <Icon className={`w-7 h-7 ${course.iconColor}`} />
                </div>

                <h3 className="font-display text-xl font-bold text-slate-900 mb-2">{course.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-5">{course.desc}</p>

                <div className="flex items-center gap-4 mb-6 text-sm text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4" />
                    {course.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                    {course.rating}
                  </span>
                  <span>{course.students} students</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full ${course.bg} ${course.iconColor}`}>
                    {course.level}
                  </span>
                  {enrolled ? (
                    <span className="flex items-center gap-1.5 text-sm font-semibold text-emerald-600 px-4 py-2.5 bg-emerald-50 rounded-xl">
                      <CheckCircle2 className="w-4 h-4" />
                      Enrolled
                    </span>
                  ) : (
                    <button
                      onClick={() => handleEnroll(course.slug, course.title)}
                      disabled={enrolling === course.slug}
                      className={`group/btn flex items-center gap-1.5 text-sm font-semibold px-5 py-2.5 rounded-xl text-white bg-gradient-to-r ${course.color} shadow-lg hover:scale-105 transition-all duration-200 disabled:opacity-60`}
                    >
                      {enrolling === course.slug ? 'Enrolling...' : (
                        <>
                          Enroll
                          <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                        </>
                      )}
                    </button>
                  )}
                </div>

                <div
                  className={`absolute bottom-0 left-0 right-0 h-1 rounded-b-3xl bg-gradient-to-r ${course.color} transition-opacity duration-300 ${
                    hovered === i ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <a
            href="#courses"
            className="inline-flex items-center gap-2 px-8 py-4 text-base font-semibold text-primary-600 border-2 border-primary-200 rounded-2xl hover:bg-primary-50 hover:border-primary-400 transition-all duration-300 group"
          >
            View All 500+ Courses
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
}
