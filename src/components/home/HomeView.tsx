import React from 'react';
import { Category, UserProfile, Dialogue } from '../../types';
import { Search, Flame, Award, ChevronRight, Download, Headphones, Sparkles, MessageSquare, Play } from 'lucide-react';

interface HomeViewProps {
  categories: Category[];
  profile: UserProfile;
  dialogues: Dialogue[];
  onSelectCategory: (categoryId: string) => void;
  onOpenSearch: () => void;
  onSelectDialogue: (dialogueId: string) => void;
  onStartExercise: () => void;
  onOpenAITutorWithPrompt: (promptText: string) => void;
  onToggleDownloadCategory: (categoryId: string, e: React.MouseEvent) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  categories,
  profile,
  dialogues,
  onSelectCategory,
  onOpenSearch,
  onSelectDialogue,
  onStartExercise,
  onOpenAITutorWithPrompt,
  onToggleDownloadCategory,
}) => {
  return (
    <div className="space-y-6 px-4 pt-4">
      {/* Search Bar Trigger */}
      <button
        onClick={onOpenSearch}
        className="w-full bg-slate-50 hover:bg-slate-100/80 border border-slate-200/80 rounded-2xl px-4 py-3 text-left flex items-center justify-between text-slate-400 shadow-sm transition-all group"
      >
        <div className="flex items-center gap-3">
          <Search className="w-5 h-5 text-slate-400 group-hover:text-gold-600 transition-colors" />
          <span className="text-sm font-medium text-slate-500">
            Buscar frase em inglês, português ou tema...
          </span>
        </div>
        <span className="bg-white px-2 py-0.5 rounded-lg border border-slate-200 text-[10px] font-bold text-slate-400">
          ⌘K
        </span>
      </button>

      {/* Gamification Stats Bar */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white rounded-2xl p-4 shadow-lg flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gold-400/20 border border-gold-400/30 flex items-center justify-center text-gold-400">
            <Flame className="w-6 h-6 fill-current animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-lg font-black text-white">{profile.streakDays}</span>
              <span className="text-xs font-bold text-gold-400 uppercase tracking-wider">dias de sequência</span>
            </div>
            <p className="text-[11px] text-slate-300">Pratique todo dia para destravar fluência</p>
          </div>
        </div>

        <div className="text-right">
          <div className="flex items-center justify-end gap-1 text-gold-400">
            <Award className="w-4 h-4" />
            <span className="text-sm font-black">{profile.xp} XP</span>
          </div>
          <span className="text-[10px] text-slate-400">{profile.level}</span>
        </div>
      </div>

      {/* Hero Highlight Banner */}
      <div className="bg-gradient-to-br from-gold-100 via-gold-50 to-amber-50 rounded-3xl p-5 border border-gold-200/60 shadow-card-soft relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-gold-300/30 rounded-full blur-2xl pointer-events-none" />
        
        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-slate-950 text-gold-400 text-xs font-bold mb-3 shadow-xs">
          <Sparkles className="w-3.5 h-3.5 fill-current" />
          Inglês Prático de Viagem
        </span>

        <h2 className="text-xl font-extrabold text-slate-900 leading-snug tracking-tight mb-2">
          Comunicação prática para qualquer situação
        </h2>

        <p className="text-xs text-slate-600 leading-relaxed mb-4">
          Frases prontas em português e inglês, áudios com velocidade lenta, guia de pronúncia fonética e diálogos reais.
        </p>

        {/* Quick Prompt Chips */}
        <div className="space-y-1.5">
          <p className="text-[11px] font-bold text-slate-700 uppercase tracking-wider">Destino rápido:</p>
          <div className="flex flex-wrap gap-2">
            {[
              { label: '✈️ Vou para Nova York', prompt: 'Vou para Nova York' },
              { label: '🏨 Reserva do Hotel', prompt: 'Dicas para reserva e check-in no hotel' },
              { label: '🍽️ Pedir no Restaurante', prompt: 'Como pedir comida e conta no restaurante' },
            ].map((chip, idx) => (
              <button
                key={idx}
                onClick={() => onOpenAITutorWithPrompt(chip.prompt)}
                className="px-3 py-1.5 rounded-xl bg-white hover:bg-gold-400 hover:text-slate-950 text-slate-700 text-xs font-semibold border border-slate-200/80 shadow-xs flex items-center gap-1 transition-all active:scale-95"
              >
                <MessageSquare className="w-3 h-3" />
                <span>{chip.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Categories Section */}
      <div>
        <div className="flex items-center justify-between mb-3 px-1">
          <h3 className="text-base font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <span>Categorias de Viagem</span>
            <span className="text-xs font-medium text-slate-400">({categories.length})</span>
          </h3>
          <span className="text-xs font-medium text-slate-500">Selecione para aprender</span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {categories.map((cat) => {
            const isDownloaded = profile.downloadedCategories.includes(cat.id);

            return (
              <div
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className="group relative bg-white hover:bg-slate-50/80 border border-slate-100 rounded-2xl p-4 shadow-card-soft hover:shadow-md transition-all duration-200 cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-3xl group-hover:scale-110 transition-transform">
                      {cat.icon}
                    </span>
                    <button
                      onClick={(e) => onToggleDownloadCategory(cat.id, e)}
                      className={`p-1.5 rounded-lg text-xs font-medium transition-colors ${
                        isDownloaded
                          ? 'bg-emerald-50 text-emerald-600 border border-emerald-200'
                          : 'bg-slate-50 text-slate-400 hover:text-slate-700'
                      }`}
                      title={isDownloaded ? 'Baixado para uso Offline' : 'Baixar para usar sem internet'}
                    >
                      <Download className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <h4 className="font-bold text-sm text-slate-900 group-hover:text-gold-600 transition-colors">
                    {cat.name}
                  </h4>
                  <p className="text-[11px] text-slate-500 line-clamp-2 mt-0.5">
                    {cat.description}
                  </p>
                </div>

                <div className="flex items-center justify-between mt-3 pt-2 border-t border-slate-50 text-[11px]">
                  <span className="font-semibold text-slate-400">
                    {cat.phraseCount} frases
                  </span>
                  <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-slate-900 group-hover:translate-x-0.5 transition-all" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Interactive Dialogue Banner Preview */}
      {dialogues.length > 0 && (
        <div className="bg-slate-900 text-white rounded-3xl p-5 shadow-xl relative overflow-hidden">
          <div className="flex items-center justify-between mb-3">
            <span className="px-2.5 py-1 rounded-full bg-gold-400 text-slate-950 text-[10px] font-black uppercase tracking-wider flex items-center gap-1">
              <Headphones className="w-3 h-3" /> Modo Diálogo
            </span>
            <span className="text-xs text-slate-400">Conversas Reais</span>
          </div>

          <h3 className="text-base font-bold text-white mb-1">
            {dialogues[0].title}
          </h3>
          <p className="text-xs text-slate-300 mb-4 line-clamp-1">
            {dialogues[0].description}
          </p>

          <button
            onClick={() => onSelectDialogue(dialogues[0].id)}
            className="w-full py-2.5 bg-gold-400 hover:bg-gold-300 active:scale-98 text-slate-950 font-extrabold rounded-xl text-xs flex items-center justify-center gap-2 shadow-gold-glow transition-all"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Praticar Diálogo Agora</span>
          </button>
        </div>
      )}

      {/* Quick Exercise CTA */}
      <div className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-2xl p-4 shadow-md flex items-center justify-between">
        <div>
          <span className="text-[10px] uppercase tracking-wider font-extrabold text-emerald-200">
            Treino Rápido
          </span>
          <h4 className="font-extrabold text-sm text-white">Pratique 5 minutos de exercícios</h4>
          <p className="text-xs text-emerald-100">Ganhe +50 XP e mantenha a sequência</p>
        </div>
        <button
          onClick={onStartExercise}
          className="px-4 py-2.5 rounded-xl bg-white text-emerald-700 hover:bg-emerald-50 font-bold text-xs shadow-sm active:scale-95 transition-all"
        >
          Iniciar
        </button>
      </div>
    </div>
  );
};
