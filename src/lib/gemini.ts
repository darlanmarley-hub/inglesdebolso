import { storageService } from './storage';
import { ChatMessage } from '../types';

export const geminiService = {
  async sendMessage(userMessage: string, chatHistory: ChatMessage[]): Promise<ChatMessage> {
    const apiKey = storageService.getGeminiApiKey();

    if (apiKey && apiKey.trim() !== '') {
      try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [
              {
                role: 'user',
                parts: [
                  {
                    text: `Você é um tutor interativo de inglês para viagem chamado "Inglês de Bolso AI". Seu objetivo é ajudar brasileiros que vão viajar. 
Responda em português com dicas práticas, simule frases em inglês com pronúncia fonética brasileira e tradução.
A pergunta do usuário foi: "${userMessage}"`
                  }
                ]
              }
            ]
          })
        });

        const data = await response.json();
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) {
          return {
            id: `ai-${Date.now()}`,
            sender: 'ai',
            text: text,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          };
        }
      } catch (e) {
        console.warn('Fallback para simulação de IA local:', e);
      }
    }

    // Fallback simulation mode
    return this.generateSimulatedResponse(userMessage);
  },

  generateSimulatedResponse(userMessage: string): ChatMessage {
    const lower = userMessage.toLowerCase();

    let replyText = '';
    let englishTrans = '';
    let pronunciation = '';
    let suggestions: string[] = [];

    if (lower.includes('nova york') || lower.includes('ny') || lower.includes('eua') || lower.includes('estados unidos')) {
      replyText = 'Excelente escolha de viagem! Em Nova York, as situações mais comuns são no aeroporto (JFK/LaGuardia), táxi/subway e restaurantes. Vamos praticar?';
      englishTrans = 'I am traveling to New York City.';
      pronunciation = 'Ai æm træ-və-lɪŋ tuː Nuː Jɔːrk Sɪ-ti';
      suggestions = ['Como pedir um táxi em NY?', 'Onde fica o metrô?', 'Como pedir comida no restaurante?'];
    } else if (lower.includes('restaurante') || lower.includes('comida') || lower.includes('menu') || lower.includes('fome')) {
      replyText = 'Para restaurantes, lembre-se das frases chave: pedir o menu ("Can I see the menu?"), indicar restrições alimentares e pedir a conta ("Could we have the check, please?").';
      englishTrans = 'I would like to order a steak and water, please.';
      pronunciation = 'Ai vʊd laɪk tuː ɔːr-dər ə steɪk ænd ua-tər, pliːz.';
      suggestions = ['Como pedir a conta?', 'Como falar que sou vegetariano?', 'Como pedir sem gelo?'];
    } else if (lower.includes('hotel') || lower.includes('reserva') || lower.includes('quarto')) {
      replyText = 'No check-in do hotel, diga que tem uma reserva no seu nome e peça a senha do Wi-Fi. Diga: "I have a reservation under my name".';
      englishTrans = 'Could I check in now? What is the Wi-Fi password?';
      pronunciation = 'Kʊd ai tʃɛk ɪn naʊ? Uɑːt iz də uaɪ-faɪ pæs-uərd?';
      suggestions = ['Pedir toalhas extras', 'Perguntar horário do café', 'Pedir check-out tardio'];
    } else if (lower.includes('aeroporto') || lower.includes('embarque') || lower.includes('mala') || lower.includes('bagagem')) {
      replyText = 'No aeroporto, a frase mais importante ao desembarcar é perguntar onde recuperar suas malas ("Baggage claim") e onde fica a saída.';
      englishTrans = 'Where is the baggage claim and exit?';
      pronunciation = 'Uér iz də bæ-ɡɪdʒ kleɪm ænd ɛk-sət?';
      suggestions = ['Portão de embarque', 'Mala de mão', 'Voo atrasado'];
    } else {
      replyText = `Ótima pergunta! Para a situação "${userMessage}", o mais prático em inglês de viagem é manter frases curtas e educadas começando com "Excuse me" (com licença) ou "Could I have..." (poderia me dar...).`;
      englishTrans = 'Excuse me, could you help me, please?';
      pronunciation = 'ɪk-skjuːz miː, kʊd juː hɛlp miː, pliːz?';
      suggestions = ['Ver frases de Aeroporto', 'Ver frases de Hotel', 'Treinar Diálogos'];
    }

    return {
      id: `ai-${Date.now()}`,
      sender: 'ai',
      text: replyText,
      englishTranslation: englishTrans,
      pronunciationTip: pronunciation,
      suggestedPhrases: suggestions,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
  }
};
