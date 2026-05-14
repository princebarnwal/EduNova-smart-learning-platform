import { BookOpen, Award, TrendingUp, Bell, CheckSquare, BarChart2, Play, Calendar, Lock, ArrowRight } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const sampleCourses = [
  { name: 'Web Development Pro', progress: 68, color: 'from-blue-500 to-blue-600', lessons: 42, total: 62 },
  { name: 'AI Fundamentals', progress: 34, color: 'from-teal-500 to-teal-600', lessons: 18, total: 52 },
  { name: 'Data Science Bootcamp', progress: 85, color: 'from-cyan-500 to-cyan-600', lessons: 51, total: 60 },
];

const upcomingClasses = [
  { title: 'React Advanced Hooks', time: 'Today, 3:00 PM', instructor: 'Dr. Sarah Chen' },
  { title: 'ML Model Deployment', time: 'Tomorrow, 11:00 AM', instructor: 'Prof. James Kirk' },
  { title: 'Data Visualization Lab', time: 'Thu, 2:00 PM', instructor: 'Ms. Priya Sharma' },
];

const sampleAssignments = [
  { title: 'Build a REST API', due: 'Due Tomorrow', status: 'pending' as const },
  { title: 'Neural Network Exercise', due: 'Due in 3 days', status: 'pending' as const },
  { title: 'Portfolio Project', due: 'Submitted', status: 'done' as const },
];

interface DashboardProps {
  onLoginRequired: () => void;
}

export default function Dashboard({ onLoginRequired }: DashboardProps) {
  const { user, profile, enrollments } = useAuth();

  const enrolledCourses = user
    ? enrollments.map((e) => ({
        name: e.course_name,
        progress: e.progress,
        color: 'from-blue-500 to-blue-600',
        lessons: Math.round((e.progress / 100) * 60),
        total: 60,
      }))
    : sampleCourses;

  const stats = user
    ? [
        { icon: BookOpen, label: 'Enrolled', value: String(enrollments.length), color: 'text-primary-600', bg: 'bg-blue-50' },
        { icon: CheckSquare, label: 'Completed', value: String(enrollments.filter(e => e.progress >= 100).length), color: 'text-teal-600', bg: 'bg-teal-50' },
        { icon: Award, label: 'Certificates', value: String(enrollments.filter(e => e.progress >= 100).length), color: 'text-amber-600', bg: 'bg-amber-50' },
        { icon: TrendingUp, label: 'Avg Progress', value: enrollments.length ? `${Math.round(enrollments.reduce((a, e) => a + e.progress, 0) / enrollments.length)}%` : '0%', color: 'text-rose-600', bg: 'bg-rose-50' },
      ]
    : [
        { icon: BookOpen, label: 'Enrolled', value: '3', color: 'text-primary-600', bg: 'bg-blue-50' },
        { icon: CheckSquare, label: 'Completed', value: '12', color: 'text-teal-600', bg: 'bg-teal-50' },
        { icon: Award, label: 'Certificates', value: '4', color: 'text-amber-600', bg: 'bg-amber-50' },
        { icon: TrendingUp, label: 'Streak', value: '14d', color: 'text-rose-600', bg: 'bg-rose-50' },
      ];

  return (
    <section id="dashboard" className="py-24" style={{ background: 'linear-gradient(160deg, #F0FDFA 0%, #EFF6FF 100%)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-teal-50 text-teal-600 text-sm font-semibold mb-4 border border-teal-100">
            Student Dashboard
          </span>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            {user ? (
              <>Your <span className="gradient-text">Learning Hub</span></>
            ) : (
              <>EduNova <span className="gradient-text">Dashboard</span></>
            )}
          </h2>
          <p className="text-slate-500 text-lg leading-relaxed">
            {user
              ? 'Track your progress, manage assignments, and never miss a class.'
              : 'Sign in to access your personalized dashboard with progress tracking, assignments, and analytics.'}
          </p>
        </div>

        {/* Dashboard mockup */}
        <div className="relative">
          <div className="absolute inset-0 gradient-primary opacity-5 rounded-3xl blur-3xl scale-105" />

          <div className="relative glassmorphism rounded-3xl shadow-2xl shadow-blue-100 overflow-hidden border border-white/80">
            {/* Top bar */}
            <div className="gradient-primary px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center text-white font-bold text-sm border-2 border-white/30">
                  {user ? (profile?.full_name || user.email || 'U').slice(0, 2).toUpperCase() : 'A'}
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">
                    {user ? `Welcome back, ${profile?.full_name || 'Student'}!` : 'Welcome back, Alex!'}
                  </div>
                  <div className="text-blue-200 text-xs">
                    {user ? 'Continue your learning journey' : 'Sign in to see your data'}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                  <Bell className="w-4 h-4 text-white" />
                </button>
                {!user && (
                  <button
                    onClick={onLoginRequired}
                    className="px-4 py-1.5 bg-white/20 rounded-lg text-white text-xs font-medium hover:bg-white/30 transition-colors"
                  >
                    Sign In
                  </button>
                )}
              </div>
            </div>

            {/* Not logged in overlay */}
            {!user && (
              <div className="relative">
                <div className="absolute inset-0 bg-white/70 backdrop-blur-sm z-10 flex flex-col items-center justify-center py-16 gap-4">
                  <div className="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center">
                    <Lock className="w-8 h-8 text-primary-600" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-slate-900">Sign In to Access Your Dashboard</h3>
                  <p className="text-slate-500 text-sm max-w-sm text-center">Track your enrolled courses, assignments, certificates, and upcoming classes in real-time.</p>
                  <button
                    onClick={onLoginRequired}
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white gradient-primary rounded-xl shadow-lg shadow-blue-200 hover:scale-105 transition-all"
                  >
                    Sign In
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            <div className="p-6 grid lg:grid-cols-3 gap-6">
              {/* Left column */}
              <div className="lg:col-span-2 space-y-6">
                {/* Stats row */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {stats.map(({ icon: Icon, label, value, color, bg }) => (
                    <div key={label} className={`${bg} rounded-2xl p-4`}>
                      <Icon className={`w-5 h-5 ${color} mb-2`} />
                      <div className="text-xl font-bold text-slate-900">{value}</div>
                      <div className="text-xs text-slate-500">{label}</div>
                    </div>
                  ))}
                </div>

                {/* Enrolled Courses */}
                <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-50">
                  <h4 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-primary-600" />
                    {user ? 'My Enrolled Courses' : 'My Courses'}
                  </h4>
                  {enrolledCourses.length === 0 ? (
                    <div className="text-center py-8">
                      <BookOpen className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                      <p className="text-sm text-slate-400">No courses enrolled yet. Browse our catalog to get started!</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {enrolledCourses.map((course) => (
                        <div key={course.name} className="group">
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-sm font-medium text-slate-700 group-hover:text-primary-600 transition-colors cursor-pointer">{course.name}</span>
                            <div className="flex items-center gap-2">
                              <span className="text-xs text-slate-400">{course.lessons}/{course.total} lessons</span>
                              <span className="text-xs font-semibold text-slate-600">{course.progress}%</span>
                            </div>
                          </div>
                          <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full bg-gradient-to-r ${course.color} transition-all duration-500`}
                              style={{ width: `${course.progress}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Analytics chart mockup */}
                <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-50">
                  <h4 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
                    <BarChart2 className="w-4 h-4 text-teal-600" />
                    Weekly Activity
                  </h4>
                  <div className="flex items-end gap-2 h-24">
                    {[40, 65, 50, 80, 45, 90, 70].map((h, i) => (
                      <div key={i} className="flex-1 flex flex-col items-center gap-1">
                        <div
                          className="w-full rounded-t-md gradient-primary opacity-80 hover:opacity-100 transition-opacity cursor-pointer"
                          style={{ height: `${h}%` }}
                        />
                        <span className="text-xs text-slate-400">{['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right column */}
              <div className="space-y-6">
                {/* Upcoming Classes */}
                <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-50">
                  <h4 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-primary-600" />
                    Upcoming Classes
                  </h4>
                  <div className="space-y-3">
                    {upcomingClasses.map((cls) => (
                      <div key={cls.title} className="flex items-start gap-3 p-3 rounded-xl bg-blue-50 hover:bg-blue-100 transition-colors cursor-pointer group">
                        <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Play className="w-3.5 h-3.5 text-white fill-white ml-0.5" />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-slate-800 group-hover:text-primary-700 transition-colors">{cls.title}</div>
                          <div className="text-xs text-slate-400">{cls.time}</div>
                          <div className="text-xs text-teal-600">{cls.instructor}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Assignments */}
                <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-50">
                  <h4 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
                    <CheckSquare className="w-4 h-4 text-teal-600" />
                    Assignments
                  </h4>
                  <div className="space-y-2.5">
                    {sampleAssignments.map((a) => (
                      <div key={a.title} className="flex items-center gap-3">
                        <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${a.status === 'done' ? 'bg-emerald-400' : 'bg-amber-400'}`} />
                        <div className="flex-1 min-w-0">
                          <div className={`text-sm font-medium truncate ${a.status === 'done' ? 'text-slate-400 line-through' : 'text-slate-700'}`}>{a.title}</div>
                          <div className={`text-xs ${a.status === 'done' ? 'text-emerald-500' : 'text-slate-400'}`}>{a.due}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
