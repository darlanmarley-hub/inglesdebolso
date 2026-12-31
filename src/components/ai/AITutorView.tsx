import React, { useState, useEffect, useRef } from 'react';
import { geminiService } from '../../lib/gemini';
import { speechService } from '../../lib/speech';
import { ChatMessage } from '../../types';
import { storageService } from '../../lib/storage';
import { Bot, Send, Sparkles, Volume2, Key, MessageSquare, Compass, ArrowLeft } from 'lucide-react';

interface AITutorViewProps {
  initialPrompt?: string;
  onBack?: () => void;
}

export const AITutorView: React.FC<AITutorViewProps> = ({ initialPrompt, onBack }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      sender: 'ai',
      text: 'Olá! Sou o seu Tutor de Inglês de Bolso AI. Como posso te ajudar na sua viagem hoje?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      suggestedPhrases: [
        'Vou para Nova York',
        'Como pedir comida no restaurante?',
        'Problema com o quarto no hotel',
        'O que dizer na imigração?'
      ]
    }
  ]);

  const [inputMessage, setInputMessage] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [showKeyConfig, setShowKeyConfig] = useState<boolean>(false);
  const [apiKeyInput, setApiKeyInput] = useState<string>('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setApiKeyInput(storageService.getGeminiApiKey());
  }, []);

  useEffect(() => {
    if (initialPrompt) {
      handleSendMessage(initialPrompt);
    }
  }, [initialPrompt]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || inputMessage;
    if (!query.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputMessage('');
    setIsLoading(true);

    try {
      const aiReply = await geminiService.sendMessage(query, messages);
      setMessages((prev) => [...prev, aiReply]);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveApiKey = () => {
    storageService.saveGeminiApiKey(apiKeyInput);
    setShowKeyConfig(false);
    alert('Chave API Gemini salva com sucesso!');
  };

  const handleSpeakText = (text: string) => {
    speechService.speak(text, 0.9);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-120px)] max-h-[750px] px-4 pt-4 pb-2 animate-fade-in">
      {/* Top Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3 shrink-0">
        <div className="flex items-center gap-2">
          {onBack && (
            <button
              onClick={onBack}
              className="p-1.5 rounded-xl text-slate-600 hover:bg-slate-100"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          )}
          <div className="w-9 h-9 rounded-2xl bg-gold-400 text-slate-950 flex items-center justify-center shadow-gold-glow">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-extrabold text-sm text-slate-900 leading-tight">
              Tutor de Viagem IA
            </h2>
            <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Gemini AI Conectado
            </span>
          </div>
        </div>

        <button
          onClick={() => setShowKeyConfig(!showKeyConfig)}
          className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1"
          title="Configurar chave API"
        >
          <Key className="w-3.5 h-3.5" />
          <span>API Key</span>
        </button>
      </div>

      {/* Gemini API Key Config Drawer */}
      {showKeyConfig && (
        <div className="mb-3 p-3 bg-slate-900 text-white rounded-2xl text-xs space-y-2 shrink-0 animate-fade-in">
          <p className="font-bold text-gold-400">Chave API Google Gemini (Opcional)</p>
          <p className="text-[11px] text-slate-300">
            Insira sua API Key do Google AI Studio para IA real ilimitada. Se vazia, o app usará respostas simuladas locais.
          </p>
          <div className="flex gap-2">
            <input
              type="password"
              value={apiKeyInput}
              onChange={(e) => setApiKeyInput(e.target.value)}
              placeholder="AIzaSy..."
              className="flex-1 px-3 py-1.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-gold-400"
            />
            <button
              onClick={handleSaveApiKey}
              className="px-3 py-1.5 bg-gold-400 text-slate-950 font-bold rounded-xl text-xs"
            >
              Salvar
            </button>
          </div>
        </div>
      )}

      {/* Chat Messages List */}
      <div className="flex-1 overflow-y-auto space-y-3 pr-1 scrollbar-thin">
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';

          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} space-y-1`}
            >
              <div
                className={`max-w-[85%] p-3.5 rounded-3xl text-xs leading-relaxed transition-all ${
                  isUser
                    ? 'bg-slate-900 text-gold-400 font-medium rounded-br-none shadow-md'
                    : 'bg-white border border-slate-100 text-slate-900 rounded-bl-none shadow-card-soft space-y-2'
                }`}
              >
                <p className="whitespace-pre-line">{msg.text}</p>

                {/* English Translation & Audio helper for AI response */}
                {msg.englishTranslation && (
                  <div className="mt-2 pt-2 border-t border-slate-100 bg-gold-50/50 p-2.5 rounded-2xl border border-gold-200/60">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-extrabold text-slate-900 text-xs">
                        "{msg.englishTranslation}"
                      </span>
                      <button
                        onClick={() => handleSpeakText(msg.englishTranslation!)}
                        className="p-1 rounded-lg bg-gold-400 text-slate-950 hover:scale-105"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    {msg.pronunciationTip && (
                      <p className="text-[11px] font-mono text-slate-600">
                        🗣️ {msg.pronunciationTip}
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Suggested Prompt Chips */}
              {msg.suggestedPhrases && msg.suggestedPhrases.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1 max-w-[85%]">
                  {msg.suggestedPhrases.map((chip, cIdx) => (
                    <button
                      key={cIdx}
                      onClick={() => handleSendMessage(chip)}
                      className="px-2.5 py-1 rounded-xl bg-gold-100 hover:bg-gold-200 text-slate-900 text-[11px] font-bold border border-gold-300/60 flex items-center gap-1 active:scale-95 transition-all"
                    >
                      <Sparkles className="w-3 h-3 text-gold-600" />
                      <span>{chip}</span>
                    </button>
                  ))}
                </div>
              )}

              <span className="text-[9px] text-slate-400 px-1 font-medium">
                {msg.timestamp}
              </span>
            </div>
          );
        })}

        {isLoading && (
          <div className="flex items-center gap-2 p-3 bg-white rounded-2xl border border-slate-100 w-fit text-xs text-slate-500 shadow-sm">
            <Bot className="w-4 h-4 text-gold-500 animate-spin" />
            <span>AI Tutor digitando resposta...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="mt-2 pt-2 border-t border-slate-100 shrink-0">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder="Digite sua dúvida de viagem em português..."
            className="flex-1 px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-slate-900 text-xs font-medium focus:outline-none focus:border-gold-400 focus:bg-white shadow-xs"
          />

          <button
            type="submit"
            disabled={!inputMessage.trim() || isLoading}
            className="w-11 h-11 rounded-2xl bg-gold-400 hover:bg-gold-300 disabled:opacity-50 text-slate-950 flex items-center justify-center shadow-gold-glow active:scale-95 transition-all"
          >
            <Send className="w-4 h-4 fill-current" />
          </button>
        </form>
      </div>
    </div>
  );
};
