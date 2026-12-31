import React, { useState } from 'react';
import { Volume2, Turtle, BookOpen, Layers, Link2, AlertTriangle, Mic } from 'lucide-react';
import { speechService } from '../../lib/speech';

type StudyTopicId = 'phrasal' | 'tenses' | 'connectors' | 'false-friends' | 'pronunciation';

interface StudyExample {
  id: string;
  title: string;
  subtitle: string;
  explanation: string;
  english: string;
  portuguese: string;
}

const TOPICS: { id: StudyTopicId; label: string; icon: React.ReactNode }[] = [
  { id: 'phrasal', label: 'Phrasal Verbs', icon: <Layers className="w-3.5 h-3.5" /> },
  { id: 'tenses', label: 'Tempos Verbais', icon: <BookOpen className="w-3.5 h-3.5" /> },
  { id: 'connectors', label: 'Conectivos', icon: <Link2 className="w-3.5 h-3.5" /> },
  { id: 'false-friends', label: 'Falsos Cognatos', icon: <AlertTriangle className="w-3.5 h-3.5" /> },
  { id: 'pronunciation', label: 'Pronúncia', icon: <Mic className="w-3.5 h-3.5" /> },
];

const CONTENT_BY_TOPIC: Record<StudyTopicId, StudyExample[]> = {
  phrasal: [
    {
      id: 'pv-1',
      title: 'Figure out',
      subtitle: 'Descobrir / Resolver / Entender',
      explanation: 'Muito usado no dia a dia quando você descobre como algo funciona ou resolve um problema.',
      english: "Don't worry, we will figure it out together.",
      portuguese: 'Não se preocupe, nós vamos resolver isso juntos.',
    },
    {
      id: 'pv-2',
      title: 'Run out of',
      subtitle: 'Ficar sem / Acabar o estoque',
      explanation: 'Indica que algo acabou em casa, no trabalho ou no carro.',
      english: 'We ran out of coffee this morning.',
      portuguese: 'Ficamos sem café hoje de manhã.',
    },
    {
      id: 'pv-3',
      title: 'Pick up',
      subtitle: 'Buscar alguém / Pegar algo',
      explanation: 'Usado para buscar uma pessoa de carro ou pegar uma encomenda.',
      english: 'Can you pick me up at the airport at six?',
      portuguese: 'Você pode me buscar no aeroporto às seis?',
    },
    {
      id: 'pv-4',
      title: 'Drop off',
      subtitle: 'Deixar alguém ou algo em um local',
      explanation: 'O oposto de pick up quando você está de carro/Uber.',
      english: 'Please drop me off right at the hotel entrance.',
      portuguese: 'Por favor, me deixe bem na entrada do hotel.',
    },
    {
      id: 'pv-5',
      title: 'Look forward to',
      subtitle: 'Estar ansioso / animado por algo',
      explanation: 'Sempre seguido de substantivo ou verbo com -ing (ex: seeing you).',
      english: "I'm really looking forward to our trip.",
      portuguese: 'Estou muito animado para a nossa viagem.',
    },
    {
      id: 'pv-6',
      title: 'Get back to',
      subtitle: 'Retornar o contato para alguém',
      explanation: 'Essencial no trabalho e mensagens quando você precisa checar algo antes de responder.',
      english: 'Let me check my schedule and get back to you.',
      portuguese: 'Deixa eu olhar minha agenda e te retorno.',
    },
    {
      id: 'pv-7',
      title: 'Wrap up',
      subtitle: 'Encerrar / Finalizar',
      explanation: 'Muito comum no final de reuniões ou tarefas.',
      english: "Let's wrap up this meeting and grab lunch.",
      portuguese: 'Vamos encerrar esta reunião e ir almoçar.',
    },
  ],

  tenses: [
    {
      id: 'tn-1',
      title: 'Simple Present (Rotina e Fatos)',
      subtitle: 'I work / She works / Do you...?',
      explanation: 'Para hábitos diários e verdades gerais. Lembre-se do -s em he/she/it.',
      english: 'She works from home three days a week.',
      portuguese: 'Ela trabalha de casa três dias por semana.',
    },
    {
      id: 'tn-2',
      title: 'Present Continuous (Agora)',
      subtitle: 'am / is / are + verbo com -ing',
      explanation: 'Para ações acontecendo neste exato momento ou planos muito próximos.',
      english: "I'm waiting for my flight at gate twelve.",
      portuguese: 'Estou esperando o meu voo no portão doze.',
    },
    {
      id: 'tn-3',
      title: 'Simple Past (Passado Concluído)',
      subtitle: 'worked / went / did / didn’t',
      explanation: 'Para ações que começaram e terminaram em um momento específico do passado.',
      english: 'We arrived at the hotel late last night.',
      portuguese: 'Nós chegamos ao hotel tarde ontem à noite.',
    },
    {
      id: 'tn-4',
      title: 'Future with "Going to" (Planos)',
      subtitle: 'am / is / are + going to + verbo',
      explanation: 'Forma mais comum na fala para planos e intenções já decididas.',
      english: "I'm going to visit my family next weekend.",
      portuguese: 'Eu vou visitar minha família no próximo fim de semana.',
    },
    {
      id: 'tn-5',
      title: 'Future with "Will" (Decisão na Hora)',
      subtitle: 'will / ’ll + verbo',
      explanation: 'Para decisões tomadas no momento da fala, promessas ou ofertas de ajuda.',
      english: "I'll send you the address right now.",
      portuguese: 'Eu te mando o endereço agora mesmo.',
    },
    {
      id: 'tn-6',
      title: 'Present Perfect (Experiência / Até Agora)',
      subtitle: 'have / has + particípio',
      explanation: 'Conecta o passado ao presente: experiências de vida ou algo que começou antes e continua.',
      english: 'I have been to New York twice.',
      portuguese: 'Eu já fui para Nova York duas vezes.',
    },
  ],

  connectors: [
    {
      id: 'cn-1',
      title: 'Actually',
      subtitle: 'Na verdade / Na realidade',
      explanation: 'Usado para corrigir suavemente uma informação ou dar um detalhe real (não significa "atualmente").',
      english: 'Actually, I prefer tea instead of coffee.',
      portuguese: 'Na verdade, eu prefiro chá em vez de café.',
    },
    {
      id: 'cn-2',
      title: 'By the way',
      subtitle: 'A propósito / Aliás',
      explanation: 'Perfeito para mudar de assunto naturalmente ou lembrar de algo no meio da conversa.',
      english: 'By the way, did you book the restaurant?',
      portuguese: 'A propósito, você reservou o restaurante?',
    },
    {
      id: 'cn-3',
      title: 'However',
      subtitle: 'No entanto / Porém',
      explanation: 'Equivalente mais elegante a "but", muito usado em conversas e e-mails.',
      english: 'The hotel is small; however, it is very clean.',
      portuguese: 'O hotel é pequeno; porém, é muito limpo.',
    },
    {
      id: 'cn-4',
      title: 'Even though',
      subtitle: 'Embora / Mesmo que',
      explanation: 'Mostra contraste entre duas ideias reais.',
      english: 'We went for a walk even though it was cold.',
      portuguese: 'Fomos caminhar mesmo estando frio.',
    },
    {
      id: 'cn-5',
      title: 'As soon as',
      subtitle: 'Assim que / Logo que',
      explanation: 'Indica que uma ação acontece imediatamente após outra.',
      english: 'Call me as soon as you arrive at the airport.',
      portuguese: 'Me ligue assim que você chegar ao aeroporto.',
    },
    {
      id: 'cn-6',
      title: 'In case',
      subtitle: 'Caso / Se por acaso',
      explanation: 'Usado para falar de prevenção ou precaução.',
      english: 'Take a jacket in case it gets cold tonight.',
      portuguese: 'Leve um casaco caso esfrie hoje à noite.',
    },
  ],

  'false-friends': [
    {
      id: 'ff-1',
      title: 'Pretend ≠ Pretender',
      subtitle: 'Pretend = Fingir | Intend / Plan = Pretender',
      explanation: 'Um dos erros mais comuns! "Pretend" significa fingir.',
      english: 'He pretended to be asleep.',
      portuguese: 'Ele fingiu estar dormindo.',
    },
    {
      id: 'ff-2',
      title: 'Push ≠ Puxar',
      subtitle: 'Push = Empurrar | Pull = Puxar',
      explanation: 'Em portas de lojas e aeroportos, "Push" é empurrar e "Pull" é puxar.',
      english: 'Push the door to open it.',
      portuguese: 'Empurre a porta para abri-la.',
    },
    {
      id: 'ff-3',
      title: 'Parents ≠ Parentes',
      subtitle: 'Parents = Pai e Mãe | Relatives = Parentes',
      explanation: '"Parents" se refere apenas aos seus pais.',
      english: 'My parents live in another city.',
      portuguese: 'Meus pais moram em outra cidade.',
    },
    {
      id: 'ff-4',
      title: 'Library ≠ Livraria',
      subtitle: 'Library = Biblioteca | Bookstore = Livraria',
      explanation: 'Você empresta livros na library e compra livros na bookstore.',
      english: 'I bought this book at the bookstore.',
      portuguese: 'Eu comprei este livro na livraria.',
    },
    {
      id: 'ff-5',
      title: 'Realize ≠ Realizar',
      subtitle: 'Realize = Perceber / Dar-se conta',
      explanation: 'Para "realizar um sonho ou projeto", use "achieve" ou "accomplish".',
      english: "I didn't realize it was so late.",
      portuguese: 'Eu não percebi que era tão tarde.',
    },
  ],

  pronunciation: [
    {
      id: 'pr-1',
      title: 'Live vs. Leave (Vogal curta vs. longa)',
      subtitle: 'live (lêv) = morar | leave (liiv) = sair / partir',
      explanation: 'Em "leave", o som do "i" é bem alongado; em "live" é curto e rápido.',
      english: 'I live near the station, and I leave at eight.',
      portuguese: 'Eu moro perto da estação e saio às oito.',
    },
    {
      id: 'pr-2',
      title: 'Som de "TH" (Think / That)',
      subtitle: 'Língua levemente entre os dentes',
      explanation: 'Não troque por "T" ou "S". Sopre o ar suavemente com a ponta da língua nos dentes.',
      english: 'I think this is the best option.',
      portuguese: 'Eu acho que esta é a melhor opção.',
    },
    {
      id: 'pr-3',
      title: 'Letras Mudas (Receipt / Listen / Island)',
      subtitle: 'receipt (ri-SÍT) | listen (LÍ-sen) | island (ÁI-land)',
      explanation: 'Essas palavras têm letras escritas que nunca são pronunciadas.',
      english: 'Listen carefully and keep your receipt.',
      portuguese: 'Ouça com atenção e guarde sua nota fiscal.',
    },
    {
      id: 'pr-4',
      title: 'Ligação de Palavras (Connected Speech)',
      subtitle: '"Check it out" soa como "tché-ki-ráut"',
      explanation: 'Nativos juntam o final de uma palavra com a vogal da próxima.',
      english: 'Check it out, it is right in front of you.',
      portuguese: 'Dá uma olhada, está bem na sua frente.',
    },
  ],
};

export const DeepStudyView: React.FC = () => {
  const [activeTopic, setActiveTopic] = useState<StudyTopicId>('phrasal');
  const [playingId, setPlayingId] = useState<string | null>(null);

  const items = CONTENT_BY_TOPIC[activeTopic];

  const handleSpeak = (id: string, text: string, rate: number) => {
    setPlayingId(id);
    speechService.speak(text, rate, () => setPlayingId(null));
  };

  return (
    <div className="max-w-2xl mx-auto px-3 sm:px-6 py-6 space-y-5 animate-fade-in">
      {/* Topic Selector */}
      <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-1">
        {TOPICS.map((topic) => {
          const isActive = activeTopic === topic.id;
          return (
            <button
              key={topic.id}
              onClick={() => setActiveTopic(topic.id)}
              className={`shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-colors ${
                isActive
                  ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              {topic.icon}
              <span>{topic.label}</span>
            </button>
          );
        })}
      </div>

      {/* Study Cards */}
      <div className="space-y-3">
        {items.map((item) => {
          const isPlaying = playingId === item.id;
          return (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-sm space-y-3"
            >
              <div>
                <h3 className="text-lg sm:text-base font-extrabold text-slate-900">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-xs font-bold text-blue-600 mt-0.5">
                  {item.subtitle}
                </p>
                <p className="text-sm sm:text-xs text-slate-600 mt-1.5 leading-relaxed">
                  {item.explanation}
                </p>
              </div>

              <div className="bg-slate-50 rounded-xl p-4 border border-slate-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <button
                    type="button"
                    onClick={() => handleSpeak(item.id, item.english, 1.0)}
                    className="text-base sm:text-sm font-bold text-slate-900 hover:text-blue-700 text-left cursor-pointer active:opacity-80 transition-colors"
                  >
                    {item.english}
                  </button>
                  <p className="text-sm sm:text-xs font-medium text-emerald-700">
                    {item.portuguese}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => handleSpeak(item.id, item.english, 1.0)}
                    className={`px-4 py-2.5 sm:px-3 sm:py-1.5 rounded-xl sm:rounded-lg text-sm sm:text-xs font-bold flex items-center gap-1.5 border transition-colors ${
                      isPlaying
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-white text-blue-700 border-blue-200 hover:bg-blue-50'
                    }`}
                  >
                    <Volume2 className={`w-4 h-4 sm:w-3.5 sm:h-3.5 ${isPlaying ? 'animate-pulse' : ''}`} />
                    <span>Ouvir</span>
                  </button>
                  <button
                    onClick={() => handleSpeak(item.id, item.english, 0.7)}
                    title="Ouvir devagar"
                    className="p-2.5 sm:p-1.5 rounded-xl sm:rounded-lg bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 transition-colors"
                  >
                    <Turtle className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
