import { Category, Phrase, Dialogue, Exercise } from '../types';

export const INITIAL_CATEGORIES: Category[] = [
  {
    id: 'aeroporto',
    name: 'Aeroporto',
    icon: '✈️',
    description: 'Check-in, bagagens, portão de embarque e imigração',
    color: '#3B82F6',
    phraseCount: 12
  },
  {
    id: 'hotel',
    name: 'Hotel',
    icon: '🏨',
    description: 'Reservas, recepção, Wi-Fi e café da manhã',
    color: '#8B5CF6',
    phraseCount: 10
  },
  {
    id: 'restaurante',
    name: 'Restaurante',
    icon: '🍽️',
    description: 'Fazer pedidos, pedir a conta e restrições',
    color: '#EF4444',
    phraseCount: 12
  },
  {
    id: 'compras',
    name: 'Compras',
    icon: '🛍️',
    description: 'Preços, provador, descontos e tamanhos',
    color: '#EC4899',
    phraseCount: 10
  },
  {
    id: 'transporte',
    name: 'Transporte',
    icon: '🚕',
    description: 'Táxi, Uber, metrô, ônibus e direções',
    color: '#F59E0B',
    phraseCount: 10
  },
  {
    id: 'emergencias',
    name: 'Emergências',
    icon: '🏥',
    description: 'Farmácia, médico, perdas e polícia',
    color: '#DC2626',
    phraseCount: 8
  },
  {
    id: 'pagamentos',
    name: 'Pagamentos',
    icon: '💳',
    description: 'Cartão de crédito, troco, caixas eletrônicos e moedas',
    color: '#10B981',
    phraseCount: 8
  },
  {
    id: 'conversacao',
    name: 'Conversação Básica',
    icon: '🗣️',
    description: 'Cumprimentos, agradecimentos e pequenas conversas',
    color: '#6366F1',
    phraseCount: 12
  },
  {
    id: 'seguranca',
    name: 'Segurança & Imigração',
    icon: '👮',
    description: 'Passaporte, alfândega, raio-X e oficiais',
    color: '#475569',
    phraseCount: 8
  },
  {
    id: 'trabalho',
    name: 'Trabalho & Viagens',
    icon: '🎯',
    description: 'Reuniões, networking e viagens de negócios',
    color: '#0EA5E9',
    phraseCount: 8
  }
];

export const INITIAL_PHRASES: Phrase[] = [
  // Aeroporto
  {
    id: 'aero-1',
    categoryId: 'aeroporto',
    english: 'Where is the departures area?',
    portuguese: 'Onde fica a área de embarque?',
    phonetic: 'Uér iz də dɪ-pɑːr-tʃərz e-ri-ə?',
    tip: 'Use no aeroporto ao procurar o setor de voos que saem.'
  },
  {
    id: 'aero-2',
    categoryId: 'aeroporto',
    english: 'Where is the check-in desk?',
    portuguese: 'Onde fica o balcão de check-in?',
    phonetic: 'Uér iz də tʃɛk-ɪn dɛsk?',
    tip: 'Primeira coisa a procurar ao chegar no aeroporto.'
  },
  {
    id: 'aero-3',
    categoryId: 'aeroporto',
    english: 'I would like a window seat, please.',
    portuguese: 'Gostaria de um assento na janela, por favor.',
    phonetic: 'Ai vʊd laɪk ə uɪn-doʊ siːt, pliːz.',
    tip: 'Substitua "window" por "aisle" (corredor) se preferir corredor.'
  },
  {
    id: 'aero-4',
    categoryId: 'aeroporto',
    english: 'Is my flight on time?',
    portuguese: 'Meu voo está no horário?',
    phonetic: 'Iz maɪ flaɪt ɑːn taɪm?',
    tip: 'Pergunte aos agentes de bordo ou guichê.'
  },
  {
    id: 'aero-5',
    categoryId: 'aeroporto',
    english: 'Where can I collect my luggage?',
    portuguese: 'Onde posso pegar minha bagagem?',
    phonetic: 'Uér kæn ai kə-lɛkt maɪ lʌ-ɡɪdʒ?',
    tip: 'Procure por "Baggage Claim" ao desembarcar.'
  },
  {
    id: 'aero-6',
    categoryId: 'aeroporto',
    english: 'I have a connecting flight to New York.',
    portuguese: 'Tenho um voo de conexão para Nova York.',
    phonetic: 'Ai hæv ə kə-nɛk-tɪŋ flaɪt tuː nuː jɔːrk.',
    tip: 'Útil em escalas internacionais.'
  },
  {
    id: 'aero-7',
    categoryId: 'aeroporto',
    english: 'Here is my passport and boarding pass.',
    portuguese: 'Aqui está meu passaporte e cartão de embarque.',
    phonetic: 'Hɪr iz maɪ pæs-pɔːrt ænd bɔːr-dɪŋ pæs.',
    tip: 'Tenha ambos em mãos ao passar no portão.'
  },
  {
    id: 'aero-8',
    categoryId: 'aeroporto',
    english: 'Is this bag considered carry-on?',
    portuguese: 'Esta bolsa é considerada bagagem de mão?',
    phonetic: 'Iz ðɪs bæɡ kən-sɪ-dərd kæ-ri ɑːn?',
    tip: 'Carry-on indica a mala que vai com você na cabine.'
  },

  // Hotel
  {
    id: 'hotel-1',
    categoryId: 'hotel',
    english: 'I have a reservation under the name Silva.',
    portuguese: 'Tenho uma reserva no nome de Silva.',
    phonetic: 'Ai hæv ə re-zər-veɪ-ʃən ʌn-dər də neɪm Sɪl-və.',
    tip: 'Troque "Silva" pelo seu sobrenome.'
  },
  {
    id: 'hotel-2',
    categoryId: 'hotel',
    english: 'What is the Wi-Fi password?',
    portuguese: 'Qual é a senha do Wi-Fi?',
    phonetic: 'Uɑːt iz də uaɪ-faɪ pæs-uərd?',
    tip: 'Dica essencial logo ao fazer o check-in.'
  },
  {
    id: 'hotel-3',
    categoryId: 'hotel',
    english: 'What time is breakfast served?',
    portuguese: 'A que horas é servido o café da manhã?',
    phonetic: 'Uɑːt taɪm iz brɛk-fəst sɜːrvd?',
    tip: 'Pergunte para não perder o horário do buffet.'
  },
  {
    id: 'hotel-4',
    categoryId: 'hotel',
    english: 'Could I have extra towels, please?',
    portuguese: 'Poderia me mandar toalhas extras, por favor?',
    phonetic: 'Kʊd ai hæv ɛks-trə taʊ-əlz, pliːz?',
    tip: 'Útil para solicitar serviço de quarto ou recepção.'
  },
  {
    id: 'hotel-5',
    categoryId: 'hotel',
    english: 'What time is check-out?',
    portuguese: 'A que horas é o check-out?',
    phonetic: 'Uɑːt taɪm iz tʃɛk-aʊt?',
    tip: 'Geralmente entre 10h e 12h no horário local.'
  },

  // Restaurante
  {
    id: 'rest-1',
    categoryId: 'restaurante',
    english: 'A table for two, please.',
    portuguese: 'Uma mesa para dois, por favor.',
    phonetic: 'Ə teɪ-bəl fɔːr tuː, pliːz.',
    tip: 'Troque "two" pelo número de pessoas: one, three, four.'
  },
  {
    id: 'rest-2',
    categoryId: 'restaurante',
    english: 'Can I see the menu, please?',
    portuguese: 'Posso ver o menu, por favor?',
    phonetic: 'Kæn ai siː də me-njuː, pliːz?',
    tip: 'Pedindo o cardápio ao garçom.'
  },
  {
    id: 'rest-3',
    categoryId: 'restaurante',
    english: 'I would like to order now.',
    portuguese: 'Gostaria de fazer o pedido agora.',
    phonetic: 'Ai vʊd laɪk tuː ɔːr-dər naʊ.',
    tip: 'Chame a atenção educada do garçom.'
  },
  {
    id: 'rest-4',
    categoryId: 'restaurante',
    english: 'Could we have the check, please?',
    portuguese: 'Pode nos trazer a conta, por favor?',
    phonetic: 'Kʊd ui hæv də tʃɛk, pliːz?',
    tip: 'Em inglês americano diz-se "check", em britânico "bill".'
  },
  {
    id: 'rest-5',
    categoryId: 'restaurante',
    english: 'Is service included?',
    portuguese: 'A gorjeta/serviço está incluída?',
    phonetic: 'Iz sɜːr-vɪs ɪn-kluː-dəd?',
    tip: 'Nos EUA é comum deixar 15% a 20% de tip.'
  },
  {
    id: 'rest-6',
    categoryId: 'restaurante',
    english: 'I am allergic to gluten / nuts.',
    portuguese: 'Sou alérgico a glúten / castanhas.',
    phonetic: 'Ai æm ə-lɜːr-dʒɪk tuː ɡluː-tən / nʌts.',
    tip: 'Frase vital para segurança alimentar.'
  },

  // Compras
  {
    id: 'comp-1',
    categoryId: 'compras',
    english: 'How much does this cost?',
    portuguese: 'Quanto custa isto?',
    phonetic: 'Haʊ mʌtʃ dʌz ðɪs kɔːst?',
    tip: 'Perguntando o preço de um item.'
  },
  {
    id: 'comp-2',
    categoryId: 'compras',
    english: 'Where is the fitting room?',
    portuguese: 'Onde fica o provador?',
    phonetic: 'Uér iz də fɪ-tɪŋ ruːm?',
    tip: 'Para experimentar roupas antes de comprar.'
  },
  {
    id: 'comp-3',
    categoryId: 'compras',
    english: 'Do you have this in a larger / smaller size?',
    portuguese: 'Você tem isto num tamanho maior / menor?',
    phonetic: 'Duː juː hæv ðɪs ɪn ə lɑːr-dʒər / smɔː-lər saɪz?',
    tip: 'Tamanhos comuns: S (Small), M (Medium), L (Large).'
  },
  {
    id: 'comp-4',
    categoryId: 'compras',
    english: 'I am just browsing, thank you!',
    portuguese: 'Estou só dando uma olhadinha, obrigado!',
    phonetic: 'Ai æm dʒʌst braʊ-zɪŋ, θæŋk juː!',
    tip: 'Resposta amigável quando o vendedor aborda.'
  },

  // Transporte
  {
    id: 'trans-1',
    categoryId: 'transporte',
    english: 'Take me to this address, please.',
    portuguese: 'Leve-me para este endereço, por favor.',
    phonetic: 'Teɪk miː tuː ðɪs ə-drɛs, pliːz.',
    tip: 'Mostre o mapa ou endereço impresso no celular para o motorista.'
  },
  {
    id: 'trans-2',
    categoryId: 'transporte',
    english: 'How much to go to the city center?',
    portuguese: 'Quanto custa ir para o centro da cidade?',
    phonetic: 'Haʊ mʌtʃ tuː ɡoʊ tuː də sɪ-ti sɛn-tər?',
    tip: 'Combinar a estimativa antes de entrar no táxi.'
  },
  {
    id: 'trans-3',
    categoryId: 'transporte',
    english: 'Where is the nearest subway station?',
    portuguese: 'Onde fica a estação de metrô mais próxima?',
    phonetic: 'Uér iz də nɪ-rəst sʌb-ueɪ steɪ-ʃən?',
    tip: 'Em Londres chama-se "Underground" ou "Tube".'
  },

  // Emergências
  {
    id: 'emerg-1',
    categoryId: 'emergencias',
    english: 'I need help, please!',
    portuguese: 'Preciso de ajuda, por favor!',
    phonetic: 'Ai niːd hɛlp, pliːz!',
    tip: 'Frase imediata de socorro.'
  },
  {
    id: 'emerg-2',
    categoryId: 'emergencias',
    english: 'I lost my passport.',
    portuguese: 'Perdi meu passaporte.',
    phonetic: 'Ai lɔːst maɪ pæs-pɔːrt.',
    tip: 'Vá ao consulado brasileiro no país visitado.'
  },
  {
    id: 'emerg-3',
    categoryId: 'emergencias',
    english: 'Where is the nearest pharmacy?',
    portuguese: 'Onde fica a farmácia mais próxima?',
    phonetic: 'Uér iz də nɪ-rəst fɑːr-mə-si?',
    tip: 'Nos EUA é chamada de "Drugstore" ou "Pharmacy".'
  },

  // Pagamentos
  {
    id: 'pag-1',
    categoryId: 'pagamentos',
    english: 'Do you accept credit cards?',
    portuguese: 'Vocês aceitam cartão de crédito?',
    phonetic: 'Duː juː æk-sɛpt krɛ-dət kɑːrdz?',
    tip: 'Confirme antes de fazer o consumo.'
  },
  {
    id: 'pag-2',
    categoryId: 'pagamentos',
    english: 'Can I pay contactless?',
    portuguese: 'Posso pagar por aproximação?',
    phonetic: 'Kæn ai peɪ kɑːn-tæk-tləs?',
    tip: 'Para pagamento com Apple Pay, Google Pay ou cartão.'
  },

  // Conversação Básica
  {
    id: 'conv-1',
    categoryId: 'conversacao',
    english: 'Hello, how are you?',
    portuguese: 'Olá, como vai você?',
    phonetic: 'He-loʊ, haʊ ɑːr juː?',
    tip: 'Cumprimento padrão e educado.'
  },
  {
    id: 'conv-2',
    categoryId: 'conversacao',
    english: 'Excuse me, do you speak Portuguese?',
    portuguese: 'Com licença, você fala português?',
    phonetic: 'ɪk-skjuːz miː, duː juː spiːk pɔːr-tʃʊ-ɡiːz?',
    tip: 'Útil em hotéis ou aeroportos globais.'
  },
  {
    id: 'conv-3',
    categoryId: 'conversacao',
    english: 'I don’t speak English very well.',
    portuguese: 'Eu não falo inglês muito bem.',
    phonetic: 'Ai doʊnt spiːk ɪŋ-ɡlɪʃ ve-ri uɛl.',
    tip: 'Demonstra humildade e faz o interlocutor falar devagar.'
  },
  {
    id: 'conv-4',
    categoryId: 'conversacao',
    english: 'Could you speak slower, please?',
    portuguese: 'Você poderia falar mais devagar, por favor?',
    phonetic: 'Kʊd juː spiːk sloʊ-ər, pliːz?',
    tip: 'Ajuda muito a compreender sotaques nativos.'
  }
];

export const INITIAL_DIALOGUES: Dialogue[] = [
  {
    id: 'diag-aeroporto',
    categoryId: 'aeroporto',
    categoryName: 'Aeroporto',
    title: 'Check-in no Aeroporto',
    description: 'Simulação completa de atendimento no balcão da companhia aérea',
    icon: '✈️',
    turns: [
      {
        id: 'd1-1',
        speaker: 'Passageiro',
        speakerRole: 'user',
        english: 'Good morning, where is the check-in desk for Flight 450?',
        portuguese: 'Bom dia, onde fica o balcão de check-in para o Voo 450?',
        phonetic: 'Gʊd mɔːr-nɪŋ, uér iz də tʃɛk-ɪn dɛsk fɔːr flaɪt fɔːr-faɪv-oʊ?'
      },
      {
        id: 'd1-2',
        speaker: 'Agente da Companhia',
        speakerRole: 'agent',
        english: 'Go straight ahead and turn left at counter number 4.',
        portuguese: 'Vá em frente e vire à esquerda no balcão número 4.',
        phonetic: 'Goʊ streɪt ə-hɛd ænd tɜːrn lɛft æt kaʊn-tər nʌm-bər fɔːr.'
      },
      {
        id: 'd1-3',
        speaker: 'Passageiro',
        speakerRole: 'user',
        english: 'Thank you! Here is my passport.',
        portuguese: 'Obrigado! Aqui está meu passaporte.',
        phonetic: 'θæŋk juː! Hɪr iz maɪ pæs-pɔːrt.'
      },
      {
        id: 'd1-4',
        speaker: 'Agente da Companhia',
        speakerRole: 'agent',
        english: 'Do you have any bags to check in?',
        portuguese: 'Você tem alguma bagagem para despachar?',
        phonetic: 'Duː juː hæv e-ni bæɡz tuː tʃɛk ɪn?'
      },
      {
        id: 'd1-5',
        speaker: 'Passageiro',
        speakerRole: 'user',
        english: 'Just one suitcase, and this carry-on bag.',
        portuguese: 'Apenas uma mala, e esta bolsa de mão.',
        phonetic: 'Dʒʌst uʌn suːt-keɪs, ænd ðɪs kæ-ri ɑːn bæɡ.'
      },
      {
        id: 'd1-6',
        speaker: 'Agente da Companhia',
        speakerRole: 'agent',
        english: 'Perfect. Your gate is B12. Boarding starts at 3:30 PM.',
        portuguese: 'Perfeito. Seu portão é o B12. O embarque começa às 15h30.',
        phonetic: 'Pɜːr-fɪkt. Jʊər ɡeɪt iz biː-tuɛlv. Bɔːr-dɪŋ stɑːrts æt θriː-θɜːr-ti piː-ɛm.'
      }
    ]
  },
  {
    id: 'diag-hotel',
    categoryId: 'hotel',
    categoryName: 'Hotel',
    title: 'Check-in no Hotel',
    description: 'Chegando ao hotel e confirmando sua reserva',
    icon: '🏨',
    turns: [
      {
        id: 'd2-1',
        speaker: 'Hóspede',
        speakerRole: 'user',
        english: 'Hello! I would like to check in, please.',
        portuguese: 'Olá! Gostaria de fazer o check-in, por favor.',
        phonetic: 'He-loʊ! Ai vʊd laɪk tuː tʃɛk ɪn, pliːz.'
      },
      {
        id: 'd2-2',
        speaker: 'Recepcionista',
        speakerRole: 'agent',
        english: 'Welcome! Can I have your name and passport, please?',
        portuguese: 'Seja bem-vindo! Pode me dar seu nome e passaporte, por favor?',
        phonetic: 'Uɛl-kəm! Kæn ai hæv jʊər neɪm ænd pæs-pɔːrt, pliːz?'
      },
      {
        id: 'd2-3',
        speaker: 'Hóspede',
        speakerRole: 'user',
        english: 'Sure, my name is Lucas Santos. Here is my document.',
        portuguese: 'Claro, meu nome é Lucas Santos. Aqui está meu documento.',
        phonetic: 'ʃʊr, maɪ neɪm iz Lu-kəs San-tʊs. Hɪr iz maɪ dɑː-kjə-mənt.'
      },
      {
        id: 'd2-4',
        speaker: 'Recepcionista',
        speakerRole: 'agent',
        english: 'Great! You are in room 402. Breakfast is from 7 to 10 AM.',
        portuguese: 'Ótimo! Você está no quarto 402. O café da manhã é das 7h às 10h.',
        phonetic: 'Greɪt! Juː ɑːr ɪn ruːm fɔːr-oʊ-tuː. Brɛk-fəst iz frʌm sɛ-vən tuː tɛn eɪ-ɛm.'
      }
    ]
  },
  {
    id: 'diag-restaurante',
    categoryId: 'restaurante',
    categoryName: 'Restaurante',
    title: 'Pedindo Comida',
    description: 'Como fazer o pedido e solicitar a conta no restaurante',
    icon: '🍽️',
    turns: [
      {
        id: 'd3-1',
        speaker: 'Cliente',
        speakerRole: 'user',
        english: 'Excuse me, could I see the menu, please?',
        portuguese: 'Com licença, poderia ver o cardápio, por favor?',
        phonetic: 'ɪk-skjuːz miː, kʊd ai siː də me-njuː, pliːz?'
      },
      {
        id: 'd3-2',
        speaker: 'Garçom',
        speakerRole: 'agent',
        english: 'Here you go! Are you ready to order drinks?',
        portuguese: 'Aqui está! Está pronto para pedir bebidas?',
        phonetic: 'Hɪr juː ɡoʊ! ɑːr juː re-di tuː ɔːr-dər drɪŋks?'
      },
      {
        id: 'd3-3',
        speaker: 'Cliente',
        speakerRole: 'user',
        english: 'Yes, I will have a still water and the grilled chicken.',
        portuguese: 'Sim, vou querer uma água sem gás e o frango grelhado.',
        phonetic: 'Jɛs, ai uɪl hæv ə stɪl ua-tər ænd də ɡrɪld tʃɪ-kən.'
      },
      {
        id: 'd3-4',
        speaker: 'Garçom',
        speakerRole: 'agent',
        english: 'Excellent choice. I will bring it right away.',
        portuguese: 'Excelente escolha. Trago em instantes.',
        phonetic: 'ɛk-sə-lənt tʃɔɪs. Ai uɪl brɪŋ ɪt raɪt ə-ueɪ.'
      }
    ]
  }
];

export const INITIAL_EXERCISES: Exercise[] = [
  {
    id: 'ex-1',
    type: 'translation',
    question: 'Como se diz "Onde fica o balcão de check-in?" em inglês?',
    options: [
      'Where is the check-in desk?',
      'How much is the ticket?',
      'I want to order food.',
      'What time is the flight?'
    ],
    correctAnswer: 'Where is the check-in desk?',
    explanation: '"Where is" significa "onde fica", e "check-in desk" é o balcão de check-in no aeroporto.'
  },
  {
    id: 'ex-2',
    type: 'complete',
    question: 'Preencha a lacuna:',
    promptPortuguese: 'Gostaria de um assento na janela, por favor.',
    englishContext: 'I would like a ______ seat, please.',
    options: ['window', 'table', 'ticket', 'flight'],
    correctAnswer: 'window',
    explanation: '"Window seat" é assento na janela. Se quisesse corredor, seria "aisle seat".'
  },
  {
    id: 'ex-3',
    type: 'listen',
    question: 'Escute a frase e escolha a tradução correta:',
    audioText: 'Could we have the check, please?',
    phonetic: 'Kʊd ui hæv də tʃɛk, pliːz?',
    options: [
      'Pode nos trazer a conta, por favor?',
      'Onde fica o banheiro, por favor?',
      'Vocês aceitam cartão de crédito?',
      'Qual é a senha do Wi-Fi?'
    ],
    correctAnswer: 'Pode nos trazer a conta, por favor?',
    explanation: '"The check" ou "the bill" é a expressão usada em restaurantes para pedir a conta.'
  },
  {
    id: 'ex-4',
    type: 'scramble',
    question: 'Monte a frase que significa: "Qual é a senha do Wi-Fi?"',
    promptPortuguese: 'Qual é a senha do Wi-Fi?',
    scrambleWords: ['password?', 'is', 'What', 'Wi-Fi', 'the'],
    correctAnswer: 'What is the Wi-Fi password?',
    explanation: 'Em inglês a ordem correta para perguntas com "What is" é: What + is + the + objeto + noun.'
  },
  {
    id: 'ex-5',
    type: 'translation',
    question: 'Qual é a forma amigável de dizer "Estou só dando uma olhadinha" nas compras?',
    options: [
      'I am just browsing, thank you!',
      'I want to buy everything.',
      'Where is my credit card?',
      'Give me a discount please.'
    ],
    correctAnswer: 'I am just browsing, thank you!',
    explanation: '"Browsing" é o termo exato usado quando você está apenas olhando os produtos numa loja.'
  }
];
