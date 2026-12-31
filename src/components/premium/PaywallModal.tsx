import React, { useState } from 'react';
import { UserProfile } from '../../types';
import { Sparkles, Check, X, ShieldCheck, Zap, Lock, CreditCard } from 'lucide-react';

interface PaywallModalProps {
  isOpen: boolean;
  profile: UserProfile;
  onClose: () => void;
  onUnlockPremium: (plan: 'monthly' | 'annual' | 'lifetime') => void;
}

export const PaywallModal: React.FC<PaywallModalProps> = ({
  isOpen,
  profile,
  onClose,
  onUnlockPremium,
}) => {
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'annual' | 'lifetime'>('annual');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleSimulatePurchase = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      onUnlockPremium(selectedPlan);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-5 shadow-2xl relative border border-slate-100 my-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Hero Gold Header */}
        <div className="text-center space-y-2 pt-2">
          <div className="w-14 h-14 rounded-3xl bg-gradient-to-br from-gold-400 to-gold-500 text-slate-950 mx-auto flex items-center justify-center text-2xl font-black shadow-gold-glow">
            👑
          </div>
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gold-100 text-gold-800 text-[11px] font-black uppercase tracking-wider">
            <Sparkles className="w-3 h-3 text-gold-600" /> Inglês de Bolso Premium
          </span>
          <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">
            Viaje sem limites de comunicação
          </h3>
          <p className="text-xs text-slate-500 max-w-xs mx-auto">
            Desbloqueie áudios ilimitados, download completo offline e inteligência artificial de conversação.
          </p>
        </div>

        {/* Feature Comparison List */}
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 space-y-2 text-xs">
          {[
            'Acesso a todas as 10+ categorias de viagem',
            'Download 100% offline para voos e passeios',
            'Áudios em velocidade lenta (0.6x) e auto-repetição',
            'Tutor de Inteligência Artificial Gemini liberado',
            'Gravador de voz para treino e comparação de pronúncia',
            'Sem anúncios ou bloqueios de frases'
          ].map((feat, idx) => (
            <div key={idx} className="flex items-center gap-2 text-slate-800 font-semibold">
              <Check className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{feat}</span>
            </div>
          ))}
        </div>

        {/* Pricing Cards */}
        <div className="space-y-2.5">
          {[
            {
              id: 'annual',
              title: 'Plano Anual',
              price: 'R$ 99,90 / ano',
              subtitle: 'Equivale a R$ 8,32/mês (Economize 60%)',
              badge: 'MAIS POPULAR ⭐',
              highlight: true
            },
            {
              id: 'monthly',
              title: 'Plano Mensal',
              price: 'R$ 19,90 / mês',
              subtitle: 'Cancele quando quiser sem fidelidade',
              highlight: false
            },
            {
              id: 'lifetime',
              title: 'Acesso Vitalício',
              price: 'R$ 199,90 (Pagamento Único)',
              subtitle: 'Acesso para sempre para todas as suas viagens',
              highlight: false
            }
          ].map((plan) => {
            const isSelected = selectedPlan === plan.id;

            return (
              <div
                key={plan.id}
                onClick={() => setSelectedPlan(plan.id as any)}
                className={`p-3.5 rounded-2xl border transition-all cursor-pointer relative flex items-center justify-between ${
                  isSelected
                    ? 'border-gold-400 bg-gold-50/40 ring-2 ring-gold-400/30'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                {plan.badge && (
                  <span className="absolute -top-2.5 right-4 px-2 py-0.5 rounded-full bg-slate-900 text-gold-400 text-[9px] font-black">
                    {plan.badge}
                  </span>
                )}

                <div>
                  <h4 className="font-extrabold text-sm text-slate-900">{plan.title}</h4>
                  <p className="text-[11px] text-slate-500 font-medium">{plan.subtitle}</p>
                </div>

                <div className="text-right">
                  <span className="font-black text-sm text-slate-900">{plan.price}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Payment Simulation Buttons */}
        <div className="space-y-2 pt-1">
          <button
            onClick={handleSimulatePurchase}
            disabled={isProcessing}
            className="w-full py-3.5 rounded-2xl bg-gold-400 hover:bg-gold-300 text-slate-950 font-black text-sm shadow-gold-glow flex items-center justify-center gap-2 active:scale-98 transition-all"
          >
            {isProcessing ? (
              <span>Processando compra segura...</span>
            ) : (
              <>
                <CreditCard className="w-4 h-4" />
                <span>Assinar Agora (In-App Purchase)</span>
              </>
            )}
          </button>

          <div className="flex items-center justify-center gap-4 text-[10px] font-semibold text-slate-400">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> Google Play Billing
            </span>
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> Apple Pay / App Store
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
