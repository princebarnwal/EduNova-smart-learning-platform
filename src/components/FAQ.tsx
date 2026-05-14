import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    q: 'Do I receive a certificate upon course completion?',
    a: 'Yes! Every EduNova course awards a blockchain-verified digital certificate upon completion. These certificates are industry-recognized, shareable on LinkedIn, and include a verifiable QR code for employers to authenticate.',
  },
  {
    q: 'How long do I have access to course materials?',
    a: 'You get lifetime access to all course materials, including video lessons, downloadable resources, and any future content updates. Study at your own pace — there are no deadlines unless it\'s a cohort-based program.',
  },
  {
    q: 'What are the course fees? Are there any hidden charges?',
    a: 'Course fees vary by program. We offer flexible payment plans, monthly subscriptions, and one-time purchases. There are absolutely no hidden charges. Many foundational courses are free to audit, with certificates available through paid enrollment.',
  },
  {
    q: 'Can I interact with mentors directly?',
    a: 'Absolutely! Every course includes weekly live Q&A sessions with mentors, a dedicated discussion forum, and direct messaging for enrolled students. Premium plans include 1-on-1 mentorship sessions.',
  },
  {
    q: 'How long does each course take to complete?',
    a: 'Course durations range from 4 to 16 weeks depending on depth. Most students spend 8–12 hours per week. Since you have lifetime access, you can go faster or slower based on your schedule.',
  },
  {
    q: 'Is there a free trial available?',
    a: "Yes! You can access the first module of any course for free. We also offer a 7-day free trial for the EduNova Pro subscription, which gives full access to all 500+ courses, no credit card required.",
  },
  {
    q: 'What happens if I need to pause my learning?',
    a: 'No problem at all. You can pause your progress at any time and resume from exactly where you left off. Your progress, notes, and assignments are all saved indefinitely.',
  },
  {
    q: 'Are the courses updated regularly?',
    a: 'Yes — all courses are reviewed quarterly by our expert panel and updated to reflect current industry standards, tools, and practices. Enrollment includes access to all future updates.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24" style={{ background: 'linear-gradient(160deg, #F8FAFC 0%, #EFF6FF 100%)' }}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-50 text-primary-600 text-sm font-semibold mb-4 border border-blue-100">
            FAQ
          </span>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-slate-500 text-lg leading-relaxed">
            Everything you need to know about EduNova. Can't find an answer? Reach out to our support team.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden ${
                open === i ? 'border-primary-200 shadow-lg shadow-blue-50' : 'border-slate-100 shadow-sm'
              }`}
            >
              <button
                className="w-full flex items-center justify-between px-6 py-5 text-left gap-4 group"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className={`font-semibold text-base transition-colors duration-200 ${open === i ? 'text-primary-600' : 'text-slate-800 group-hover:text-primary-600'}`}>
                  {faq.q}
                </span>
                <div className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 ${
                  open === i ? 'gradient-primary shadow-md' : 'bg-slate-100 group-hover:bg-blue-50'
                }`}>
                  {open === i
                    ? <Minus className="w-3.5 h-3.5 text-white" />
                    : <Plus className="w-3.5 h-3.5 text-slate-500 group-hover:text-primary-600" />
                  }
                </div>
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  open === i ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-6 pb-5">
                  <div className="w-full h-px bg-slate-100 mb-4" />
                  <p className="text-slate-500 leading-relaxed text-sm">{faq.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-slate-500 mb-4">Still have questions?</p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-white gradient-primary rounded-xl shadow-lg shadow-blue-200 hover:scale-105 transition-all duration-200"
          >
            Contact Support
          </a>
        </div>
      </div>
    </section>
  );
}
