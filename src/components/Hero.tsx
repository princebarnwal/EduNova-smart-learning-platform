import { ArrowRight, Play, Sparkles, BookOpen, Users, Award } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const YOUTUBE_DEMO_URL = 'https://www.youtube.com/watch?v=dQw4w9WgXcQ';

interface HeroProps {
  onRegisterClick: () => void;
}

export default function Hero({ onRegisterClick }: HeroProps) {
  const { user } = useAuth();
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #EFF6FF 0%, #F0FDFA 50%, #F8FAFC 100%)' }}
    >
      {/* Animated background shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute -top-20 -right-20 w-96 h-96 rounded-full opacity-20 animate-float"
          style={{ background: 'radial-gradient(circle, #2563EB, #14B8A6)' }}
        />
        <div
          className="absolute top-1/2 -left-32 w-72 h-72 rounded-full opacity-10 animate-float-delayed"
          style={{ background: 'radial-gradient(circle, #14B8A6, #67E8F9)' }}
        />
        <div
          className="absolute bottom-10 right-1/4 w-56 h-56 rounded-full opacity-15 animate-float-slow"
          style={{ background: 'radial-gradient(circle, #2563EB, #93c5fd)' }}
        />
        <svg className="absolute inset-0 w-full h-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="dots" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="2" fill="#2563EB" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 lg:pt-32 lg:pb-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left content */}
          <div className="text-center lg:text-left space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-primary-600 text-sm font-semibold">
              <Sparkles className="w-4 h-4 text-teal-500" />
              AI-Powered Smart Learning Platform
            </div>

            <div>
              <h1 className="font-display font-bold leading-tight text-5xl sm:text-6xl lg:text-[3.75rem] xl:text-[4.25rem] text-slate-900">
                Learn Skills That
              </h1>
              <h1 className="font-display font-bold leading-tight text-5xl sm:text-6xl lg:text-[3.75rem] xl:text-[4.25rem]">
                <span className="gradient-text">Shape Your Future</span>
              </h1>
            </div>

            <p className="text-lg text-slate-500 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Unlock your potential with personalized AI-driven courses, expert mentors, and industry-recognized certifications. Join thousands learning the skills tomorrow's careers demand.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="#courses"
                className="group inline-flex items-center justify-center gap-2 px-7 py-4 text-base font-semibold text-white gradient-primary rounded-2xl shadow-xl shadow-blue-200 hover:shadow-blue-300 hover:scale-105 transition-all duration-300"
              >
                Explore Courses
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              {!user && (
                <button
                  onClick={onRegisterClick}
                  className="group inline-flex items-center justify-center gap-2.5 px-7 py-4 text-base font-semibold text-white gradient-primary rounded-2xl shadow-xl shadow-blue-200 hover:shadow-blue-300 hover:scale-105 transition-all duration-300"
                >
                  Get Started
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              )}
              <a
                href={YOUTUBE_DEMO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2.5 px-7 py-4 text-base font-semibold text-slate-700 bg-white rounded-2xl shadow-lg shadow-slate-100 hover:shadow-xl hover:scale-105 border border-slate-100 transition-all duration-300"
              >
                <div className="w-7 h-7 rounded-full gradient-primary flex items-center justify-center">
                  <Play className="w-3 h-3 text-white fill-white ml-0.5" />
                </div>
                Watch Demo
              </a>
            </div>

            <div className="flex items-center justify-center lg:justify-start gap-8 pt-2">
              {[
                { icon: Users, value: '10K+', label: 'Students' },
                { icon: BookOpen, value: '500+', label: 'Courses' },
                { icon: Award, value: '95%', label: 'Success Rate' },
              ].map(({ icon: Icon, value, label }) => (
                <div key={label} className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                    <Icon className="w-4 h-4 text-primary-600" />
                  </div>
                  <div>
                    <div className="text-base font-bold text-slate-900 leading-none">{value}</div>
                    <div className="text-xs text-slate-400 mt-0.5">{label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right illustration */}
          <div className="relative flex items-center justify-center">
            <div className="relative w-full max-w-md">
              <div
                className="absolute inset-0 rounded-3xl blur-3xl opacity-30 animate-pulse-slow"
                style={{ background: 'linear-gradient(135deg, #2563EB, #14B8A6)' }}
              />

              <div className="relative glassmorphism rounded-3xl p-8 shadow-2xl shadow-blue-100">
                <img
                  src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Students learning"
                  className="w-full h-64 object-cover rounded-2xl"
                />

                <div className="absolute -top-4 -left-4 glassmorphism rounded-2xl p-4 shadow-lg shadow-blue-100 animate-float">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
                      <BookOpen className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-400">Current Course</div>
                      <div className="text-sm font-semibold text-slate-800">Web Dev Pro</div>
                      <div className="w-24 h-1.5 bg-slate-100 rounded-full mt-1">
                        <div className="w-3/4 h-full rounded-full" style={{ background: 'linear-gradient(90deg, #2563EB, #14B8A6)' }} />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="absolute -bottom-4 -right-4 glassmorphism rounded-2xl p-4 shadow-lg shadow-teal-100 animate-float-delayed">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center">
                      <Award className="w-5 h-5 text-amber-500" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-400">Achievement</div>
                      <div className="text-sm font-semibold text-slate-800">Certificate Earned</div>
                    </div>
                  </div>
                </div>

                <div className="absolute top-4 right-4 glassmorphism rounded-xl px-3 py-1.5 shadow-md animate-float-slow">
                  <span className="text-xs font-bold gradient-text">AI Powered</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 60L1440 60L1440 20C1200 55 900 65 720 40C540 15 240 55 0 20L0 60Z" fill="#F8FAFC" />
        </svg>
      </div>
    </section>
  );
}
