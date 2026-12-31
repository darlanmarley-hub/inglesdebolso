import React, { useState } from 'react';
import { UserProfile } from '../../types';
import { supabase, isSupabaseConfigured } from '../../lib/supabase';
import { User, Award, Flame, Star, Sparkles, Shield, LogOut, Mail, Lock, Settings, ChevronRight, Check } from 'lucide-react';

interface ProfileViewProps {
  profile: UserProfile;
  onOpenPremium: () => void;
  onUpdateProfile: (updated: UserProfile) => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  profile,
  onOpenPremium,
  onUpdateProfile,
}) => {
  const [showAuthModal, setShowAuthModal] = useState<boolean>(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [emailInput, setEmailInput] = useState<string>('');
  const [passwordInput, setPasswordInput] = useState<string>('');

  const handleSimulatedSocialLogin = (provider: 'Google' | 'Apple') => {
    onUpdateProfile({
      ...profile,
      name: `Viajante ${provider}`,
      email: `viajante.${provider.toLowerCase()}@inglesdebolso.com`,
    });
    setShowAuthModal(false);
    alert(`Login efetuado com sucesso via ${provider}!`);
  };

  const handleEmailAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput) return;

    onUpdateProfile({
      ...profile,
      name: emailInput.split('@')[0],
      email: emailInput,
    });
    setShowAuthModal(false);
    alert('Login realizado com sucesso!');
  };

  return (
    <div className="space-y-5 px-4 pt-4 pb-8 animate-fade-in">
      {/* Profile Header */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-white rounded-3xl p-5 shadow-xl relative overflow-hidden">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-gold-400 text-slate-950 flex items-center justify-center font-black text-2xl shadow-gold-glow border-2 border-white/20">
            <span>👤</span>
          </div>

          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-extrabold text-white tracking-tight">{profile.name}</h2>
              {profile.isPremium && (
                <span className="px-2 py-0.5 rounded-full bg-gold-400 text-slate-950 text-[10px] font-black">
                  PRO
                </span>
              )}
            </div>
            <p className="text-xs text-slate-300">{profile.email}</p>
            <span className="inline-block mt-1 text-[11px] font-bold text-gold-400 bg-gold-400/10 px-2 py-0.5 rounded-lg border border-gold-400/20">
              {profile.level}
            </span>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-2 mt-5 pt-4 border-t border-slate-800 text-center">
          <div className="bg-slate-800/60 p-2.5 rounded-2xl border border-slate-700/50">
            <span className="text-[10px] text-slate-400 font-bold uppercase block">Sequência</span>
            <div className="flex items-center justify-center gap-1 text-gold-400 font-black text-base mt-0.5">
              <Flame className="w-4 h-4 fill-current" />
              <span>{profile.streakDays}d</span>
            </div>
          </div>

          <div className="bg-slate-800/60 p-2.5 rounded-2xl border border-slate-700/50">
            <span className="text-[10px] text-slate-400 font-bold uppercase block">Total XP</span>
            <div className="flex items-center justify-center gap-1 text-gold-400 font-black text-base mt-0.5">
              <Award className="w-4 h-4" />
              <span>{profile.xp}</span>
            </div>
          </div>

          <div className="bg-slate-800/60 p-2.5 rounded-2xl border border-slate-700/50">
            <span className="text-[10px] text-slate-400 font-bold uppercase block">Salvos</span>
            <div className="flex items-center justify-center gap-1 text-gold-400 font-black text-base mt-0.5">
              <Star className="w-4 h-4 fill-current" />
              <span>{profile.favorites.phrases.length}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Upgrade Banner if Free */}
      {!profile.isPremium && (
        <div className="bg-gradient-to-r from-gold-400 to-amber-500 text-slate-950 rounded-2xl p-4 shadow-gold-glow flex items-center justify-between">
          <div>
            <h4 className="font-extrabold text-sm text-slate-950 flex items-center gap-1">
              <Sparkles className="w-4 h-4 fill-current" /> Desbloqueie o Premium
            </h4>
            <p className="text-xs text-slate-900/80">
              Modo offline completo, IA de conversação e todos os áudios.
            </p>
          </div>
          <button
            onClick={onOpenPremium}
            className="px-3.5 py-2 rounded-xl bg-slate-950 text-gold-400 font-bold text-xs shadow-md active:scale-95 transition-all"
          >
            Assinar
          </button>
        </div>
      )}

      {/* Account & Sync Section */}
      <div className="bg-white border border-slate-100 rounded-3xl p-4 shadow-card-soft space-y-3">
        <h3 className="font-extrabold text-xs text-slate-400 uppercase tracking-wider">Conta e Sincronização</h3>

        <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-200/80">
          <div>
            <span className="font-bold text-xs text-slate-900 block">Sincronização Supabase Cloud</span>
            <span className="text-[11px] text-slate-500">
              {isSupabaseConfigured() ? 'Conectado à nuvem' : 'Modo local seguro ativo'}
            </span>
          </div>
          <button
            onClick={() => setShowAuthModal(true)}
            className="px-3 py-1.5 rounded-xl bg-slate-900 text-gold-400 text-xs font-bold shadow-xs"
          >
            {profile.email.includes('inglesdebolso') ? 'Fazer Login' : 'Gerenciar Conta'}
          </button>
        </div>
      </div>

      {/* Auth Modal */}
      {showAuthModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 space-y-4 shadow-2xl relative">
            <h3 className="text-lg font-extrabold text-slate-900 text-center">
              Entre no Inglês de Bolso
            </h3>

            {/* Social Login Buttons */}
            <div className="space-y-2">
              <button
                onClick={() => handleSimulatedSocialLogin('Google')}
                className="w-full py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-800 text-xs font-bold flex items-center justify-center gap-2"
              >
                <span>🔴 Entrar com Google</span>
              </button>
              <button
                onClick={() => handleSimulatedSocialLogin('Apple')}
                className="w-full py-2.5 rounded-xl bg-slate-950 text-white text-xs font-bold flex items-center justify-center gap-2"
              >
                <span> Entrar com Apple</span>
              </button>
            </div>

            <div className="relative flex py-1 items-center">
              <div className="flex-grow border-t border-slate-200"></div>
              <span className="flex-shrink mx-2 text-[10px] text-slate-400 font-bold uppercase">ou e-mail</span>
              <div className="flex-grow border-t border-slate-200"></div>
            </div>

            <form onSubmit={handleEmailAuth} className="space-y-3">
              <input
                type="email"
                placeholder="Seu e-mail"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium"
                required
              />
              <input
                type="password"
                placeholder="Sua senha"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium"
                required
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-gold-400 text-slate-950 font-black text-xs shadow-gold-glow"
              >
                Entrar / Cadastrar
              </button>
            </form>

            <button
              onClick={() => setShowAuthModal(false)}
              className="w-full text-center text-xs font-bold text-slate-500"
            >
              Cancelar
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
