import { FileText, Sparkles, Clock, Check, ArrowRight, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { openCheckout } from '@/checkout';

interface LandingPageProps {
  onStart: () => void;
}

export function LandingPage({ onStart }: LandingPageProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-navy-900">
      {/* Nav */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-navy-100">
        <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-navy-900 flex items-center justify-center">
              <FileText className="w-5 h-5 text-emerald-400" strokeWidth={2.5} />
            </div>
            <span className="font-display font-extrabold text-lg tracking-tight">
              Proposal<span className="text-emerald-600">Fast</span>
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-navy-600">
            <a href="#how" className="hover:text-navy-900 transition-colors">How it works</a>
            <a href="#pricing" className="hover:text-navy-900 transition-colors">Pricing</a>
            <button
              onClick={onStart}
              className="text-navy-700 hover:text-navy-900 transition-colors"
            >
              Sign in
            </button>
            <button
              onClick={onStart}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-4 py-2 rounded-lg transition-colors shadow-sm"
            >
              Try It Free
            </button>
          </nav>

          <button
            className="md:hidden p-2 -mr-2 text-navy-700"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-navy-100 bg-white px-5 py-4 space-y-3 text-sm font-medium">
            <a href="#how" onClick={() => setMobileOpen(false)} className="block text-navy-600">How it works</a>
            <a href="#pricing" onClick={() => setMobileOpen(false)} className="block text-navy-600">Pricing</a>
            <button
              onClick={() => { setMobileOpen(false); onStart(); }}
              className="block w-full text-center bg-emerald-600 text-white font-semibold px-4 py-2.5 rounded-lg"
            >
              Try It Free
            </button>
          </div>
        )}
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-navy-50/60 to-white" />
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-emerald-100/40 rounded-full blur-3xl" />
        <div className="absolute top-40 -left-24 w-80 h-80 bg-navy-100/50 rounded-full blur-3xl" />

        <div className="relative max-w-6xl mx-auto px-5 pt-20 pb-24 md:pt-28 md:pb-32">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 text-sm font-medium px-3.5 py-1.5 rounded-full mb-6 animate-fade-in">
              <Sparkles className="w-4 h-4" />
              Built for freelancers & boutique agencies
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-extrabold tracking-tight leading-[1.1] text-navy-900 animate-fade-up">
              Turn Rough Project Notes Into{' '}
              <span className="text-emerald-600">Winning Client Proposals</span>{' '}
              in 30 Seconds
            </h1>
            <p className="mt-6 text-lg md:text-xl text-navy-600 leading-relaxed animate-fade-up animate-delay-200">
              Stop spending hours formatting proposals. Paste your rough scope, pick a price,
              and ProposalFast drafts a polished, persuasive proposal your clients will say yes to.
            </p>
            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up animate-delay-300">
              <button
                onClick={onStart}
                className="group inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-7 py-3.5 rounded-xl text-base transition-all shadow-lg shadow-emerald-600/20 hover:shadow-emerald-600/30 hover:-translate-y-0.5"
              >
                Try It Free
                <ArrowRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
              </button>
              <a
                href="#how"
                className="inline-flex items-center gap-2 text-navy-700 hover:text-navy-900 font-semibold px-7 py-3.5 rounded-xl border border-navy-200 hover:border-navy-300 transition-colors"
              >
                See how it works
              </a>
            </div>
            <p className="mt-4 text-sm text-navy-500 animate-fade-up animate-delay-400">
              No credit card required · Free to start
            </p>
          </div>

          {/* Preview mockup */}
          <div className="mt-16 max-w-4xl mx-auto animate-fade-up animate-delay-500">
            <div className="relative rounded-2xl border border-navy-100 bg-white shadow-2xl shadow-navy-900/10 overflow-hidden">
              <div className="flex items-center gap-1.5 px-4 py-3 border-b border-navy-100 bg-navy-50/50">
                <div className="w-3 h-3 rounded-full bg-navy-200" />
                <div className="w-3 h-3 rounded-full bg-navy-200" />
                <div className="w-3 h-3 rounded-full bg-navy-200" />
                <span className="ml-3 text-xs text-navy-400 font-medium">proposalfast.app/builder</span>
              </div>
              <div className="grid md:grid-cols-2 gap-0">
                <div className="p-6 border-r border-navy-100 bg-navy-50/30">
                  <div className="space-y-4">
                    <div>
                      <div className="h-3 w-24 bg-navy-200 rounded mb-2" />
                      <div className="h-9 w-full bg-white rounded-lg border border-navy-100" />
                    </div>
                    <div>
                      <div className="h-3 w-20 bg-navy-200 rounded mb-2" />
                      <div className="h-9 w-full bg-white rounded-lg border border-navy-100" />
                    </div>
                    <div>
                      <div className="h-3 w-28 bg-navy-200 rounded mb-2" />
                      <div className="h-24 w-full bg-white rounded-lg border border-navy-100" />
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-7 h-7 rounded bg-emerald-500" />
                    <div className="h-3 w-28 bg-navy-200 rounded" />
                  </div>
                  <div className="h-5 w-40 bg-navy-900 rounded mb-3" />
                  <div className="space-y-2 mb-4">
                    <div className="h-2.5 w-full bg-navy-100 rounded" />
                    <div className="h-2.5 w-5/6 bg-navy-100 rounded" />
                    <div className="h-2.5 w-full bg-navy-100 rounded" />
                  </div>
                  <div className="h-4 w-32 bg-navy-900 rounded mb-2" />
                  <div className="w-10 h-1 bg-emerald-500 rounded mb-3" />
                  <div className="space-y-2">
                    <div className="h-2.5 w-full bg-navy-100 rounded" />
                    <div className="h-2.5 w-4/5 bg-navy-100 rounded" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="py-20 md:py-28 bg-white">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight text-navy-900">
              From messy notes to signed deals in three steps
            </h2>
            <p className="mt-4 text-lg text-navy-600">
              No templates to design. No formatting to fuss over. Just your input, transformed.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                step: '01',
                icon: FileText,
                title: 'Paste your notes',
                desc: 'Drop in the client name, project type, and whatever rough scope you jotted down. Bullet points, fragments, voice-memo transcripts — it all works.',
              },
              {
                step: '02',
                icon: Sparkles,
                title: 'Watch it transform',
                desc: 'ProposalFast instantly formats your input into a structured, persuasive proposal with Executive Summary, Deliverables, Timeline, Investment, and Next Steps.',
              },
              {
                step: '03',
                icon: Check,
                title: 'Send & close',
                desc: 'Copy the text, export a clean PDF, or switch between three professional themes. Send it off and watch your win rate climb.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="relative group rounded-2xl border border-navy-100 bg-white p-7 hover:border-emerald-300 hover:shadow-lg hover:shadow-navy-900/5 transition-all"
              >
                <div className="absolute top-7 right-7 font-display text-5xl font-extrabold text-navy-50 group-hover:text-emerald-50 transition-colors">
                  {item.step}
                </div>
                <div className="relative">
                  <div className="w-12 h-12 rounded-xl bg-navy-900 flex items-center justify-center mb-5">
                    <item.icon className="w-6 h-6 text-emerald-400" strokeWidth={2} />
                  </div>
                  <h3 className="font-display text-xl font-bold text-navy-900 mb-2">{item.title}</h3>
                  <p className="text-navy-600 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 md:py-28 bg-navy-50/50 border-y border-navy-100">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight text-navy-900">
              Simple, honest pricing
            </h2>
            <p className="mt-4 text-lg text-navy-600">
              Start free. Upgrade when proposals start landing you clients.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {/* Pro Plan */}
            <div className="relative rounded-2xl bg-white border border-navy-200 p-8 flex flex-col">
              <div className="inline-flex items-center gap-2 self-start bg-navy-100 text-navy-700 text-xs font-semibold px-3 py-1 rounded-full mb-5">
                <Clock className="w-3.5 h-3.5" /> Most popular
              </div>
              <h3 className="font-display text-2xl font-extrabold text-navy-900">Pro Plan</h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="font-display text-5xl font-extrabold text-navy-900">$29</span>
                <span className="text-navy-500 font-medium">/month</span>
              </div>
              <p className="mt-3 text-navy-600">Everything you need to proposal at scale.</p>
              <ul className="mt-6 space-y-3 text-sm text-navy-700 flex-1">
                {[
                  'Unlimited proposals',
                  'All 3 visual themes',
                  'PDF export & print',
                  'Proposal history & drafts',
                  'Priority email support',
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" strokeWidth={2.5} />
                    {f}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => openCheckout('pro')}
                className="mt-8 w-full bg-navy-900 hover:bg-navy-800 text-white font-semibold py-3.5 rounded-xl transition-colors"
              >
                Start Pro Plan
              </button>
            </div>

            {/* Lifetime Deal */}
            <div className="relative rounded-2xl bg-navy-900 text-white p-8 flex flex-col shadow-xl shadow-navy-900/20">
              <div className="absolute inset-0 rounded-2xl ring-1 ring-emerald-500/30" />
              <div className="relative">
                <div className="inline-flex items-center gap-2 self-start bg-emerald-500 text-navy-950 text-xs font-bold px-3 py-1 rounded-full mb-5">
                  <Sparkles className="w-3.5 h-3.5" /> Best value
                </div>
                <h3 className="font-display text-2xl font-extrabold">Lifetime Deal</h3>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="font-display text-5xl font-extrabold">$79</span>
                  <span className="text-navy-300 font-medium">one-time</span>
                </div>
                <p className="mt-3 text-navy-200">Pay once. Proposal forever.</p>
                <ul className="mt-6 space-y-3 text-sm text-navy-100 flex-1">
                  {[
                    'Everything in Pro, forever',
                    'No recurring payments',
                    'All future themes & features',
                    'PDF export & print',
                    'Lifetime updates included',
                  ].map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <Check className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" strokeWidth={2.5} />
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => openCheckout('lifetime')}
                  className="mt-8 w-full bg-emerald-500 hover:bg-emerald-400 text-navy-950 font-bold py-3.5 rounded-xl transition-colors"
                >
                  Get Lifetime Access
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-5 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight text-navy-900">
            Your next client is waiting for a yes-worthy proposal
          </h2>
          <p className="mt-4 text-lg text-navy-600">
            Try ProposalFast free — no signup, no credit card. Have a polished proposal ready to send in under a minute.
          </p>
          <button
            onClick={onStart}
            className="mt-8 inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-8 py-4 rounded-xl text-base transition-all shadow-lg shadow-emerald-600/20 hover:-translate-y-0.5"
          >
            Try It Free
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-navy-100 bg-navy-50/40">
        <div className="max-w-6xl mx-auto px-5 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-navy-900 flex items-center justify-center">
              <FileText className="w-4.5 h-4.5 text-emerald-400" strokeWidth={2.5} />
            </div>
            <span className="font-display font-bold text-navy-900">
              Proposal<span className="text-emerald-600">Fast</span>
            </span>
          </div>
          <nav className="flex items-center gap-6 text-sm font-medium text-navy-600">
            <a href="/terms" className="hover:text-navy-900 transition-colors">Terms of Service</a>
            <a href="/privacy" className="hover:text-navy-900 transition-colors">Privacy Policy</a>
            <a href="/refunds" className="hover:text-navy-900 transition-colors">Refund Policy</a>
          </nav>
          <p className="text-sm text-navy-500">
            © {new Date().getFullYear()} ProposalFast. Built for freelancers and agencies.
          </p>
        </div>
      </footer>
    </div>
  );
}
