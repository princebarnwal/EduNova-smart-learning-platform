import { Star, Quote, Award, BookOpen, Lock } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const testimonials = [
  {
    name: 'Sophia Martinez',
    role: 'Frontend Developer at Google',
    image: 'https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=150',
    text: 'EduNova completely transformed my career. The Web Development course was structured brilliantly — real projects, expert feedback, and an AI learning path that kept me engaged. I landed my dream job within 3 months of completing the bootcamp.',
    rating: 5,
    course: 'Web Development Pro',
  },
  {
    name: 'James Okonkwo',
    role: 'ML Engineer at OpenAI',
    image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150',
    text: 'The AI curriculum here is genuinely world-class. The mentors are practitioners, not just academics. The live sessions and community support made complex concepts accessible. I went from zero ML experience to building production models in 6 months.',
    rating: 5,
    course: 'Artificial Intelligence',
  },
  {
    name: 'Priya Nair',
    role: 'Data Analyst at Netflix',
    image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150',
    text: "The Data Science program gave me exactly what I needed — practical skills with real datasets. The personalized recommendations kept me on track, and the certificate is recognized by employers. Best investment in my career I've ever made.",
    rating: 5,
    course: 'Data Science Bootcamp',
  },
  {
    name: 'Alex Thompson',
    role: 'Product Manager at Stripe',
    image: 'https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg?auto=compress&cs=tinysrgb&w=150',
    text: "EduNova's Career Guidance program was a game-changer. My mentor helped me craft a compelling resume and prepare for tough PM interviews. The mock sessions were incredibly realistic. I aced my Stripe interview after just 8 weeks.",
    rating: 5,
    course: 'Career Guidance',
  },
  {
    name: 'Liu Wei',
    role: 'Finance Analyst at JPMorgan',
    image: 'https://images.pexels.com/photos/1587009/pexels-photo-1587009.jpeg?auto=compress&cs=tinysrgb&w=150',
    text: 'The Commerce & Finance curriculum is thorough and up-to-date with modern FinTech trends. The instructors explained complex financial models clearly. The certificate helped me stand out in a competitive job market.',
    rating: 5,
    course: 'Commerce & Finance',
  },
  {
    name: 'Amara Johnson',
    role: 'Communications Lead at Salesforce',
    image: 'https://images.pexels.com/photos/3184405/pexels-photo-3184405.jpeg?auto=compress&cs=tinysrgb&w=150',
    text: "I was terrified of public speaking before joining EduNova's Communication Skills course. The exercises, recordings, and personalized feedback completely rebuilt my confidence. I now lead executive presentations regularly.",
    rating: 5,
    course: 'Communication Skills',
  },
];

interface TestimonialsProps {
  onLoginRequired: () => void;
}

export default function Testimonials({ onLoginRequired }: TestimonialsProps) {
  const { user, enrollments } = useAuth();

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 gradient-primary" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-amber-50 text-amber-700 text-sm font-semibold mb-4 border border-amber-100">
            {user ? 'Your Achievements' : 'Student Stories'}
          </span>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            {user ? (
              <>Your <span className="gradient-text">Courses & Achievements</span></>
            ) : (
              <>What Our <span className="gradient-text">Students Say</span></>
            )}
          </h2>
          <p className="text-slate-500 text-lg leading-relaxed">
            {user
              ? 'Track your enrolled courses and earned achievements right here.'
              : 'Real stories from real people who transformed their careers with EduNova.'}
          </p>
        </div>

        {user ? (
          /* Logged in: show enrolled courses + achievements */
          <div>
            {/* Enrolled courses */}
            <div className="mb-12">
              <h3 className="font-display text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-primary-600" />
                My Enrolled Courses
              </h3>
              {enrollments.length === 0 ? (
                <div className="text-center py-12 bg-slate-50 rounded-2xl border border-slate-100">
                  <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                  <p className="text-slate-500 mb-4">You haven't enrolled in any courses yet.</p>
                  <a href="#courses" className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white gradient-primary rounded-xl shadow-lg shadow-blue-200 hover:scale-105 transition-all">
                    Browse Courses
                  </a>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {enrollments.map((en) => (
                    <div key={en.id} className="bg-white rounded-2xl p-6 border border-slate-100 shadow-lg shadow-slate-50 card-hover">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
                          <BookOpen className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-slate-800">{en.course_name}</h4>
                          <p className="text-xs text-slate-400">Enrolled {new Date(en.created_at).toLocaleDateString()}</p>
                        </div>
                      </div>
                      <div className="mb-2 flex items-center justify-between text-sm">
                        <span className="text-slate-500">Progress</span>
                        <span className="font-semibold text-primary-600">{en.progress}%</span>
                      </div>
                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full gradient-primary transition-all duration-500"
                          style={{ width: `${en.progress}%` }}
                        />
                      </div>
                      {en.progress >= 100 && (
                        <div className="mt-3 flex items-center gap-1.5 text-sm font-semibold text-emerald-600">
                          <Award className="w-4 h-4" />
                          Certificate Earned
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Achievements */}
            <div>
              <h3 className="font-display text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <Award className="w-6 h-6 text-amber-500" />
                Achievements
              </h3>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  { title: 'First Course Enrolled', desc: 'You took the first step!', unlocked: enrollments.length >= 1 },
                  { title: 'Course Completer', desc: 'Complete your first course', unlocked: enrollments.some(e => e.progress >= 100) },
                  { title: 'Dedicated Learner', desc: 'Enroll in 3+ courses', unlocked: enrollments.length >= 3 },
                ].map((ach) => (
                  <div
                    key={ach.title}
                    className={`rounded-2xl p-6 border text-center card-hover ${
                      ach.unlocked
                        ? 'bg-gradient-to-br from-amber-50 to-amber-100 border-amber-200 shadow-lg shadow-amber-50'
                        : 'bg-slate-50 border-slate-100 opacity-60'
                    }`}
                  >
                    <div className={`w-14 h-14 rounded-2xl mx-auto mb-3 flex items-center justify-center ${
                      ach.unlocked ? 'bg-amber-200' : 'bg-slate-200'
                    }`}>
                      <Award className={`w-7 h-7 ${ach.unlocked ? 'text-amber-600' : 'text-slate-400'}`} />
                    </div>
                    <h4 className={`font-semibold mb-1 ${ach.unlocked ? 'text-slate-900' : 'text-slate-500'}`}>{ach.title}</h4>
                    <p className="text-sm text-slate-500">{ach.desc}</p>
                    {ach.unlocked && (
                      <span className="inline-block mt-2 text-xs font-semibold text-amber-600 bg-amber-100 px-3 py-1 rounded-full">Unlocked</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* Not logged in: show testimonials with lock overlay */
          <div className="relative">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {testimonials.map((t) => (
                <div
                  key={t.name}
                  className="relative bg-white rounded-3xl p-8 border border-slate-100 card-hover shadow-lg shadow-slate-50 group"
                >
                  <div className="absolute top-6 right-6 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Quote className="w-10 h-10 text-primary-600" />
                  </div>

                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                    ))}
                  </div>

                  <p className="text-slate-600 text-sm leading-relaxed mb-6 relative z-10">"{t.text}"</p>

                  <div className="inline-block px-3 py-1 bg-blue-50 text-primary-600 text-xs font-semibold rounded-full mb-5">
                    {t.course}
                  </div>

                  <div className="flex items-center gap-3">
                    <img
                      src={t.image}
                      alt={t.name}
                      className="w-11 h-11 rounded-full object-cover border-2 border-white shadow-md"
                    />
                    <div>
                      <div className="text-sm font-semibold text-slate-900">{t.name}</div>
                      <div className="text-xs text-slate-400">{t.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Lock overlay */}
            <div className="absolute inset-0 bg-white/60 backdrop-blur-sm rounded-3xl flex flex-col items-center justify-center gap-4 z-10">
              <div className="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center">
                <Lock className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="font-display text-xl font-bold text-slate-900">Sign In to See Your Achievements</h3>
              <p className="text-slate-500 text-sm max-w-sm text-center">Log in to view your enrolled courses, progress, and earned certificates.</p>
              <button
                onClick={onLoginRequired}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white gradient-primary rounded-xl shadow-lg shadow-blue-200 hover:scale-105 transition-all"
              >
                Sign In
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
