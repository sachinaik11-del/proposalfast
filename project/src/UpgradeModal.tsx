import { useState } from 'react';
import { Check, X, Sparkles, Lock, ExternalLink } from 'lucide-react';
import { openCheckout, type CheckoutPlan } from '@/checkout';

interface UpgradeModalProps {
  open: boolean;
  onClose: () => void;
}

export function UpgradeModal({ open, onClose }: UpgradeModalProps) {
  const [selected, setSelected] = useState<CheckoutPlan>('pro');

  if (!open) return null;

  const handleUnlock = () => {
    openCheckout(selected);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 no-print">
      <div
        className="absolute inset-0 bg-navy-950/60 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden animate-fade-up">
        {/* Header */}
        <div className="relative bg-navy-900 px-7 py-8 text-white">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-navy-300 hover:text-white transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2.5 mb-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center">
              <Lock className="w-5 h-5 text-navy-950" strokeWidth={2.5} />
            </div>
            <span className="font-display text-sm font-bold uppercase tracking-wide text-emerald-400">
              You've used your free proposal
            </span>
          </div>
          <h2 className="font-display text-2xl font-extrabold leading-tight">
            Unlock Unlimited Proposals
          </h2>
          <p className="mt-2 text-navy-300 text-sm leading-relaxed">
            You've generated your free proposal. Pick a plan below — after checkout you'll
            return here with unlimited access.
          </p>
        </div>

        {/* Plans */}
        <div className="p-7 space-y-3">
          <button
            type="button"
            onClick={() => setSelected('pro')}
            aria-pressed={selected === 'pro'}
            className={`w-full text-left rounded-xl border-2 p-4 transition-colors ${
              selected === 'pro'
                ? 'border-emerald-500 bg-emerald-50/50'
                : 'border-navy-200 hover:border-navy-300'
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-2">
                <span className="font-display font-bold text-navy-900">Pro Plan</span>
                <span className="text-xs font-semibold bg-emerald-600 text-white px-2 py-0.5 rounded-full">
                  Monthly
                </span>
              </div>
              <div className="flex items-baseline gap-0.5">
                <span className="font-display text-2xl font-extrabold text-navy-900">$29</span>
                <span className="text-xs text-navy-500">/mo</span>
              </div>
            </div>
            <p className="text-sm text-navy-600">Unlimited proposals, all themes, PDF export</p>
          </button>

          <button
            type="button"
            onClick={() => setSelected('lifetime')}
            aria-pressed={selected === 'lifetime'}
            className={`w-full text-left rounded-xl border-2 p-4 transition-colors ${
              selected === 'lifetime'
                ? 'border-emerald-500 bg-emerald-50/50'
                : 'border-navy-200 hover:border-navy-300'
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-2">
                <span className="font-display font-bold text-navy-900">Lifetime Deal</span>
                <span className="text-xs font-semibold bg-navy-900 text-white px-2 py-0.5 rounded-full">
                  Best Value
                </span>
              </div>
              <div className="flex items-baseline gap-0.5">
                <span className="font-display text-2xl font-extrabold text-navy-900">$79</span>
                <span className="text-xs text-navy-500">once</span>
              </div>
            </div>
            <p className="text-sm text-navy-600">Pay once, proposal forever — no recurring fee</p>
          </button>

          <button
            onClick={handleUnlock}
            className="mt-5 w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-xl transition-all shadow-lg shadow-emerald-600/20"
          >
            <Sparkles className="w-5 h-5" />
            Unlock Unlimited Proposals
            <ExternalLink className="w-4 h-4" />
          </button>

          <div className="flex items-center justify-center gap-4 text-xs text-navy-400 mt-3">
            <span className="flex items-center gap-1">
              <Check className="w-3.5 h-3.5 text-emerald-600" /> Cancel anytime
            </span>
            <span className="flex items-center gap-1">
              <Check className="w-3.5 h-3.5 text-emerald-600" /> Secure checkout
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
