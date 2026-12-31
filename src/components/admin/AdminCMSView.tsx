import React, { useState } from 'react';
import { Category, Phrase, Dialogue, DialogueTurn } from '../../types';
import { Settings, Plus, Save, Trash2, ArrowLeft, RefreshCw, Layers, BookOpen, Headphones } from 'lucide-react';

interface AdminCMSViewProps {
  categories: Category[];
  phrases: Phrase[];
  dialogues: Dialogue[];
  onBack: () => void;
  onSaveCategories: (cats: Category[]) => void;
  onSavePhrases: (phrases: Phrase[]) => void;
  onSaveDialogues: (dialogues: Dialogue[]) => void;
}

export const AdminCMSView: React.FC<AdminCMSViewProps> = ({
  categories,
  phrases,
  dialogues,
  onBack,
  onSaveCategories,
  onSavePhrases,
  onSaveDialogues,
}) => {
  const [activeTab, setActiveTab] = useState<'phrases' | 'categories' | 'dialogues'>('phrases');

  // Form states for New Phrase
  const [newEnglish, setNewEnglish] = useState<string>('');
  const [newPortuguese, setNewPortuguese] = useState<string>('');
  const [newPhonetic, setNewPhonetic] = useState<string>('');
  const [newCategoryId, setNewCategoryId] = useState<string>(categories[0]?.id || 'aeroporto');
  const [newTip, setNewTip] = useState<string>('');

  // Form states for New Category
  const [newCatName, setNewCatName] = useState<string>('');
  const [newCatIcon, setNewCatIcon] = useState<string>('✈️');
  const [newCatDesc, setNewCatDesc] = useState<string>('');

  const handleAddPhrase = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEnglish || !newPortuguese) return;

    const phrase: Phrase = {
      id: `custom-phrase-${Date.now()}`,
      categoryId: newCategoryId,
      english: newEnglish,
      portuguese: newPortuguese,
      phonetic: newPhonetic || newEnglish,
      tip: newTip
    };

    const updated = [phrase, ...phrases];
    onSavePhrases(updated);

    // Update phrase count in category
    const catUpdated = categories.map((c) =>
      c.id === newCategoryId ? { ...c, phraseCount: c.phraseCount + 1 } : c
    );
    onSaveCategories(catUpdated);

    // Reset
    setNewEnglish('');
    setNewPortuguese('');
    setNewPhonetic('');
    setNewTip('');
    alert('Nova frase adicionada com sucesso!');
  };

  const handleDeletePhrase = (id: string) => {
    const updated = phrases.filter((p) => p.id !== id);
    onSavePhrases(updated);
  };

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName) return;

    const category: Category = {
      id: `cat-${Date.now()}`,
      name: newCatName,
      icon: newCatIcon || '📚',
      description: newCatDesc || 'Frases úteis para viagem',
      color: '#FFC400',
      phraseCount: 0
    };

    onSaveCategories([...categories, category]);
    setNewCatName('');
    setNewCatDesc('');
    alert('Nova categoria criada com sucesso!');
  };

  return (
    <div className="space-y-5 px-4 pt-4 pb-8 animate-fade-in">
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 flex items-center gap-1 text-sm font-semibold"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Voltar ao App</span>
        </button>

        <h2 className="text-lg font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
          <Settings className="w-5 h-5 text-gold-600" />
          <span>Painel Admin CMS</span>
        </h2>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 bg-slate-100 p-1 rounded-2xl">
        <button
          onClick={() => setActiveTab('phrases')}
          className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1 ${
            activeTab === 'phrases' ? 'bg-white text-slate-950 shadow-sm' : 'text-slate-600'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>Frases ({phrases.length})</span>
        </button>
        <button
          onClick={() => setActiveTab('categories')}
          className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1 ${
            activeTab === 'categories' ? 'bg-white text-slate-950 shadow-sm' : 'text-slate-600'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Categorias ({categories.length})</span>
        </button>
      </div>

      {activeTab === 'phrases' && (
        <div className="space-y-5">
          {/* Add Phrase Form */}
          <form onSubmit={handleAddPhrase} className="bg-white border border-slate-200 rounded-3xl p-5 shadow-card-soft space-y-3">
            <h3 className="font-extrabold text-sm text-slate-900 flex items-center gap-1.5">
              <Plus className="w-4 h-4 text-gold-600" />
              <span>Adicionar Nova Frase de Viagem</span>
            </h3>

            <div>
              <label className="text-[11px] font-bold text-slate-600 block mb-1">Categoria</label>
              <select
                value={newCategoryId}
                onChange={(e) => setNewCategoryId(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium bg-slate-50 focus:bg-white"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.icon} {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-600 block mb-1">Frase em Inglês</label>
              <input
                type="text"
                value={newEnglish}
                onChange={(e) => setNewEnglish(e.target.value)}
                placeholder="Ex: Can I have the check, please?"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium bg-slate-50 focus:bg-white"
                required
              />
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-600 block mb-1">Tradução em Português</label>
              <input
                type="text"
                value={newPortuguese}
                onChange={(e) => setNewPortuguese(e.target.value)}
                placeholder="Ex: Pode me trazer a conta, por favor?"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium bg-slate-50 focus:bg-white"
                required
              />
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-600 block mb-1">Guia de Pronúncia Fonética BR</label>
              <input
                type="text"
                value={newPhonetic}
                onChange={(e) => setNewPhonetic(e.target.value)}
                placeholder="Ex: Kʊd ui hæv də tʃɛk, pliːz?"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-mono bg-slate-50 focus:bg-white"
              />
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-600 block mb-1">Dica Cultural/Viagem (Opcional)</label>
              <input
                type="text"
                value={newTip}
                onChange={(e) => setNewTip(e.target.value)}
                placeholder="Ex: Gorjeta comum de 15% nos EUA"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium bg-slate-50 focus:bg-white"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-gold-400 hover:bg-gold-300 text-slate-950 font-black text-xs shadow-gold-glow"
            >
              Salvar Frase no Banco
            </button>
          </form>

          {/* Phrase List */}
          <div className="space-y-2">
            <h4 className="font-extrabold text-xs text-slate-600 uppercase tracking-wider">
              Frases Cadastradas ({phrases.length})
            </h4>
            {phrases.slice(0, 15).map((p) => (
              <div key={p.id} className="bg-white border border-slate-100 p-3 rounded-2xl flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-slate-900 block">{p.english}</span>
                  <span className="text-slate-500">{p.portuguese}</span>
                </div>
                <button
                  onClick={() => handleDeletePhrase(p.id)}
                  className="p-1.5 text-slate-400 hover:text-red-600"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'categories' && (
        <form onSubmit={handleAddCategory} className="bg-white border border-slate-200 rounded-3xl p-5 shadow-card-soft space-y-3">
          <h3 className="font-extrabold text-sm text-slate-900 flex items-center gap-1.5">
            <Plus className="w-4 h-4 text-gold-600" />
            <span>Criar Nova Categoria</span>
          </h3>

          <div>
            <label className="text-[11px] font-bold text-slate-600 block mb-1">Nome da Categoria</label>
            <input
              type="text"
              value={newCatName}
              onChange={(e) => setNewCatName(e.target.value)}
              placeholder="Ex: Aluguel de Carros"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium"
              required
            />
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-600 block mb-1">Emoji / Ícone</label>
            <input
              type="text"
              value={newCatIcon}
              onChange={(e) => setNewCatIcon(e.target.value)}
              placeholder="🚗"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium"
            />
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-600 block mb-1">Descrição</label>
            <input
              type="text"
              value={newCatDesc}
              onChange={(e) => setNewCatDesc(e.target.value)}
              placeholder="Ex: Retirada de veículo, seguro e devolução"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-gold-400 hover:bg-gold-300 text-slate-950 font-black text-xs shadow-gold-glow"
          >
            Criar Categoria
          </button>
        </form>
      )}
    </div>
  );
};
