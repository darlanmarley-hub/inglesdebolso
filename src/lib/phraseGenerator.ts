import { AnkiCard } from '../types';

const GENERATED_CARDS_KEY = 'idb_generated_cards_v2';

interface SlotPair {
  en: string;
  pt: string;
}

interface SentenceTemplate {
  en: string;
  pt: string;
  xOptions: SlotPair[];
  yOptions?: SlotPair[];
  zOptions?: SlotPair[];
}

const TEMPLATES_BY_DECK: Record<string, SentenceTemplate[]> = {
  aeroporto: [
    {
      en: '{Y}, where can I find {X}?',
      pt: '{Y}, onde posso encontrar {X}?',
      yOptions: [
        { en: 'Excuse me', pt: 'Com licença' },
        { en: 'Hi there', pt: 'Olá' },
        { en: 'Sorry to bother you', pt: 'Desculpe incomodar' },
        { en: 'Please', pt: 'Por favor' },
      ],
      xOptions: [
        { en: 'the baggage claim', pt: 'a retirada de bagagens' },
        { en: 'the currency exchange', pt: 'a casa de câmbio' },
        { en: 'the boarding gate', pt: 'o portão de embarque' },
        { en: 'customs and immigration', pt: 'a alfândega e imigração' },
        { en: 'a luggage cart', pt: 'um carrinho de bagagem' },
        { en: 'the lost and found office', pt: 'o setor de achados e perdidos' },
        { en: 'the airport lounge', pt: 'a sala VIP' },
        { en: 'the taxi stand', pt: 'o ponto de táxi' },
        { en: 'the security checkpoint', pt: 'o controle de segurança' },
        { en: 'a charging station', pt: 'um ponto para carregar o celular' },
      ],
    },
    {
      en: 'Could you help me {X} {Y}?',
      pt: 'Você poderia me ajudar a {X} {Y}?',
      xOptions: [
        { en: 'find', pt: 'encontrar' },
        { en: 'check', pt: 'conferir' },
        { en: 'change', pt: 'trocar' },
      ],
      yOptions: [
        { en: 'my boarding pass', pt: 'meu cartão de embarque' },
        { en: 'my seat assignment', pt: 'meu assento' },
        { en: 'my connecting flight', pt: 'meu voo de conexão' },
        { en: 'my baggage tag', pt: 'a etiqueta da minha mala' },
        { en: 'this customs form', pt: 'este formulário da alfândega' },
      ],
    },
    {
      en: 'My flight to {X} {Y}.',
      pt: 'Meu voo para {X} {Y}.',
      xOptions: [
        { en: 'New York', pt: 'Nova York' },
        { en: 'London', pt: 'Londres' },
        { en: 'Miami', pt: 'Miami' },
        { en: 'Toronto', pt: 'Toronto' },
        { en: 'Chicago', pt: 'Chicago' },
        { en: 'Orlando', pt: 'Orlando' },
        { en: 'Paris', pt: 'Paris' },
        { en: 'Boston', pt: 'Boston' },
      ],
      yOptions: [
        { en: 'has been delayed', pt: 'foi atrasado' },
        { en: 'is boarding now', pt: 'está embarcando agora' },
        { en: 'leaves in one hour', pt: 'sai em uma hora' },
        { en: 'was rescheduled', pt: 'foi remarcado' },
        { en: 'is on time', pt: 'está no horário' },
      ],
    },
    {
      en: 'Do I need to {X}?',
      pt: 'Eu preciso {X}?',
      xOptions: [
        { en: 'check this bag', pt: 'despachar esta mala' },
        { en: 'take my laptop out of the bag', pt: 'tirar meu notebook da mochila' },
        { en: 'show my passport again', pt: 'mostrar meu passaporte novamente' },
        { en: 'go through security again', pt: 'passar pela segurança de novo' },
        { en: 'fill out this declaration', pt: 'preencher esta declaração' },
        { en: 'remove my belt and jacket', pt: 'tirar o cinto e o casaco' },
        { en: 'pay for extra weight', pt: 'pagar por excesso de peso' },
      ],
    },
  ],

  hotel: [
    {
      en: '{Y}, could I have {X} in my room?',
      pt: '{Y}, eu poderia ter {X} no meu quarto?',
      yOptions: [
        { en: 'Hi', pt: 'Oi' },
        { en: 'Excuse me', pt: 'Com licença' },
        { en: 'Please', pt: 'Por favor' },
      ],
      xOptions: [
        { en: 'an extra pillow', pt: 'um travesseiro extra' },
        { en: 'another blanket', pt: 'outro cobertor' },
        { en: 'a hair dryer', pt: 'um secador de cabelo' },
        { en: 'an iron and ironing board', pt: 'um ferro e tábua de passar' },
        { en: 'some bottled water', pt: 'água engarrafada' },
        { en: 'fresh towels', pt: 'toalhas limpas' },
        { en: 'a baby crib', pt: 'um berço' },
        { en: 'extra hangers', pt: 'cabides extras' },
      ],
    },
    {
      en: 'Is there {X} at this hotel?',
      pt: 'Tem {X} neste hotel?',
      xOptions: [
        { en: 'a gym', pt: 'academia' },
        { en: 'a swimming pool', pt: 'piscina' },
        { en: 'free parking', pt: 'estacionamento gratuito' },
        { en: 'room service', pt: 'serviço de quarto' },
        { en: 'an airport shuttle', pt: 'transporte para o aeroporto' },
        { en: 'laundry service', pt: 'serviço de lavanderia' },
        { en: 'a business center', pt: 'espaço de trabalho' },
        { en: '24-hour reception', pt: 'recepção 24 horas' },
      ],
    },
    {
      en: 'The {X} in my room {Y}.',
      pt: '{X} do meu quarto {Y}.',
      xOptions: [
        { en: 'shower', pt: 'O chuveiro' },
        { en: 'TV', pt: 'A TV' },
        { en: 'Wi-Fi', pt: 'O Wi-Fi' },
        { en: 'heating', pt: 'O aquecimento' },
        { en: 'safe', pt: 'O cofre' },
        { en: 'door lock', pt: 'A fechadura' },
        { en: 'air conditioning', pt: 'O ar-condicionado' },
      ],
      yOptions: [
        { en: 'is not working', pt: 'não está funcionando' },
        { en: 'is making a strange noise', pt: 'está fazendo um barulho estranho' },
        { en: 'needs to be checked', pt: 'precisa ser verificado' },
      ],
    },
    {
      en: 'Could you {X} for me, please?',
      pt: 'Você poderia {X} para mim, por favor?',
      xOptions: [
        { en: 'call a taxi', pt: 'chamar um táxi' },
        { en: 'hold my bags', pt: 'guardar minhas malas' },
        { en: 'confirm my reservation', pt: 'confirmar minha reserva' },
        { en: 'extend my stay by one night', pt: 'estender minha estadia por uma noite' },
        { en: 'give me a wake-up call at seven', pt: 'me ligar para acordar às sete' },
      ],
    },
  ],

  'restaurante-cafe': [
    {
      en: 'I would like {X}, please.',
      pt: 'Eu gostaria de {X}, por favor.',
      xOptions: [
        { en: 'a grilled chicken salad', pt: 'uma salada de frango grelhado' },
        { en: 'a cheeseburger with fries', pt: 'um cheeseburger com batatas fritas' },
        { en: 'a cup of black coffee', pt: 'uma xícara de café preto' },
        { en: 'a glass of orange juice', pt: 'um copo de suco de laranja' },
        { en: 'the soup of the day', pt: 'a sopa do dia' },
        { en: 'some sparkling water', pt: 'água com gás' },
        { en: 'a slice of chocolate cake', pt: 'uma fatia de bolo de chocolate' },
        { en: 'an iced latte', pt: 'um café com leite gelado' },
        { en: 'a bottle of still water', pt: 'uma garrafa de água sem gás' },
        { en: 'a table near the window', pt: 'uma mesa perto da janela' },
      ],
    },
    {
      en: 'Could you bring us {X}?',
      pt: 'Você poderia nos trazer {X}?',
      xOptions: [
        { en: 'some extra napkins', pt: 'alguns guardanapos extras' },
        { en: 'a fork and a knife', pt: 'um garfo e uma faca' },
        { en: 'some ketchup and mustard', pt: 'ketchup e mostarda' },
        { en: 'the dessert menu', pt: 'o cardápio de sobremesas' },
        { en: 'some olive oil', pt: 'um pouco de azeite' },
        { en: 'another glass of water', pt: 'outro copo de água' },
        { en: 'the wine list', pt: 'a carta de vinhos' },
        { en: 'the check', pt: 'a conta' },
      ],
    },
    {
      en: 'Do you have any {X} {Y}?',
      pt: 'Vocês têm {Y} {X}?',
      xOptions: [
        { en: 'vegetarian', pt: 'vegetariana' },
        { en: 'vegan', pt: 'vegana' },
        { en: 'gluten-free', pt: 'sem glúten' },
        { en: 'dairy-free', pt: 'sem lactose' },
        { en: 'sugar-free', pt: 'sem açúcar' },
      ],
      yOptions: [
        { en: 'dishes', pt: 'algum prato' },
        { en: 'desserts', pt: 'alguma sobremesa' },
        { en: 'options', pt: 'alguma opção' },
      ],
    },
  ],

  'compras-mercado': [
    {
      en: 'Excuse me, where can I find {X}?',
      pt: 'Com licença, onde posso encontrar {X}?',
      xOptions: [
        { en: 'the frozen food', pt: 'os alimentos congelados' },
        { en: 'the cleaning supplies', pt: 'os produtos de limpeza' },
        { en: 'the olive oil', pt: 'o azeite de oliva' },
        { en: 'the coffee and tea', pt: 'o café e o chá' },
        { en: 'the winter jackets', pt: 'os casacos de inverno' },
        { en: 'the running shoes', pt: 'os tênis de corrida' },
        { en: 'the fresh vegetables', pt: 'os legumes frescos' },
        { en: 'the bakery section', pt: 'a padaria' },
        { en: 'the electronics aisle', pt: 'o corredor de eletrônicos' },
      ],
    },
    {
      en: 'Do you have {X} in {Y}?',
      pt: 'Você tem {X} em {Y}?',
      xOptions: [
        { en: 'this shirt', pt: 'esta camisa' },
        { en: 'this jacket', pt: 'esta jaqueta' },
        { en: 'these pants', pt: 'esta calça' },
        { en: 'this dress', pt: 'este vestido' },
        { en: 'these sneakers', pt: 'este tênis' },
      ],
      yOptions: [
        { en: 'black', pt: 'preto' },
        { en: 'white', pt: 'branco' },
        { en: 'blue', pt: 'azul' },
        { en: 'a smaller size', pt: 'um tamanho menor' },
        { en: 'a larger size', pt: 'um tamanho maior' },
        { en: 'medium', pt: 'tamanho médio' },
      ],
    },
    {
      en: 'How much is {X}?',
      pt: 'Quanto custa {X}?',
      xOptions: [
        { en: 'this pair of jeans', pt: 'esta calça jeans' },
        { en: 'a bottle of water', pt: 'uma garrafa de água' },
        { en: 'this backpack', pt: 'esta mochila' },
        { en: 'a pound of apples', pt: 'meio quilo de maçãs' },
        { en: 'this phone case', pt: 'esta capinha de celular' },
        { en: 'this gift bag', pt: 'esta sacola de presente' },
      ],
    },
  ],

  'rotina-casa': [
    {
      en: 'I need to {X} {Y}.',
      pt: 'Eu preciso {X} {Y}.',
      xOptions: [
        { en: 'brush my teeth', pt: 'escovar os dentes' },
        { en: 'charge my phone', pt: 'carregar meu celular' },
        { en: 'lock the windows', pt: 'trancar as janelas' },
        { en: 'prepare my lunch', pt: 'preparar meu almoço' },
        { en: 'set my alarm', pt: 'colocar meu despertador' },
        { en: 'do the dishes', pt: 'lavar a louça' },
        { en: 'take out the trash', pt: 'tirar o lixo' },
        { en: 'fold the laundry', pt: 'dobrar a roupa' },
      ],
      yOptions: [
        { en: 'before going to bed', pt: 'antes de ir dormir' },
        { en: 'before leaving home', pt: 'antes de sair de casa' },
        { en: 'right now', pt: 'agora mesmo' },
        { en: 'this evening', pt: 'hoje à noite' },
      ],
    },
    {
      en: 'I usually {X} on {Y}.',
      pt: 'Eu geralmente {X} {Y}.',
      xOptions: [
        { en: 'clean the house', pt: 'limpo a casa' },
        { en: 'go grocery shopping', pt: 'faço compras no mercado' },
        { en: 'visit my family', pt: 'visito minha família' },
        { en: 'cook dinner at home', pt: 'faço o jantar em casa' },
        { en: 'work out at the gym', pt: 'treino na academia' },
        { en: 'sleep in a little longer', pt: 'durmo um pouco mais' },
      ],
      yOptions: [
        { en: 'Saturdays', pt: 'aos sábados' },
        { en: 'Sundays', pt: 'aos domingos' },
        { en: 'Mondays', pt: 'às segundas-feiras' },
        { en: 'Fridays', pt: 'às sextas-feiras' },
        { en: 'weekends', pt: 'nos fins de semana' },
      ],
    },
    {
      en: "Don't forget to {X} before you leave.",
      pt: 'Não se esqueça de {X} antes de sair.',
      xOptions: [
        { en: 'take your umbrella', pt: 'levar seu guarda-chuva' },
        { en: 'turn off the stove', pt: 'desligar o fogão' },
        { en: 'grab your wallet', pt: 'pegar sua carteira' },
        { en: 'feed the dog', pt: 'dar comida ao cachorro' },
        { en: 'close the garage door', pt: 'fechar o portão da garagem' },
        { en: 'take your keys', pt: 'pegar suas chaves' },
      ],
    },
  ],

  'trabalho-reunioes': [
    {
      en: 'I will {X} {Y}.',
      pt: 'Eu vou {X} {Y}.',
      xOptions: [
        { en: 'send you the email', pt: 'te enviar o e-mail' },
        { en: 'review the document', pt: 'revisar o documento' },
        { en: 'call the client', pt: 'ligar para o cliente' },
        { en: 'update the spreadsheet', pt: 'atualizar a planilha' },
        { en: 'share the presentation', pt: 'compartilhar a apresentação' },
        { en: 'finish this report', pt: 'terminar este relatório' },
      ],
      yOptions: [
        { en: 'right after this meeting', pt: 'logo após esta reunião' },
        { en: 'by the end of the day', pt: 'até o final do dia' },
        { en: 'first thing tomorrow', pt: 'logo cedo amanhã' },
        { en: 'as soon as possible', pt: 'o mais rápido possível' },
      ],
    },
    {
      en: 'Can we move {X} to {Y}?',
      pt: 'Podemos mudar {X} para {Y}?',
      xOptions: [
        { en: 'the meeting', pt: 'a reunião' },
        { en: 'the call', pt: 'a ligação' },
        { en: 'the deadline', pt: 'o prazo' },
      ],
      yOptions: [
        { en: 'three in the afternoon', pt: 'as três da tarde' },
        { en: 'tomorrow morning', pt: 'amanhã de manhã' },
        { en: 'next Monday', pt: 'a próxima segunda-feira' },
        { en: 'later this week', pt: 'mais tarde nesta semana' },
      ],
    },
    {
      en: 'I need some help with {X}.',
      pt: 'Preciso de ajuda com {X}.',
      xOptions: [
        { en: 'this project', pt: 'este projeto' },
        { en: 'the new software', pt: 'o novo sistema' },
        { en: 'these numbers', pt: 'estes números' },
        { en: 'my schedule', pt: 'minha agenda' },
        { en: 'this presentation', pt: 'esta apresentação' },
      ],
    },
  ],

  'transporte-cidade': [
    {
      en: 'How do I get to {X} from here?',
      pt: 'Como eu chego {X} daqui?',
      xOptions: [
        { en: 'the train station', pt: 'à estação de trem' },
        { en: 'the shopping mall', pt: 'ao shopping' },
        { en: 'the nearest bank', pt: 'ao banco mais próximo' },
        { en: 'the city park', pt: 'ao parque da cidade' },
        { en: 'the main square', pt: 'à praça principal' },
        { en: 'the bus terminal', pt: 'ao terminal de ônibus' },
        { en: 'the airport', pt: 'ao aeroporto' },
      ],
    },
    {
      en: 'Does this bus stop near {X}?',
      pt: 'Este ônibus para perto {X}?',
      xOptions: [
        { en: 'the hospital', pt: 'do hospital' },
        { en: 'the university', pt: 'da universidade' },
        { en: 'downtown', pt: 'do centro' },
        { en: 'the museum', pt: 'do museu' },
        { en: 'the beach', pt: 'da praia' },
        { en: 'the stadium', pt: 'do estádio' },
      ],
    },
    {
      en: 'Could you drop me off {X}?',
      pt: 'Você poderia me deixar {X}?',
      xOptions: [
        { en: 'at the next corner', pt: 'na próxima esquina' },
        { en: 'in front of the building', pt: 'em frente ao prédio' },
        { en: 'near the subway entrance', pt: 'perto da entrada do metrô' },
        { en: 'right across the street', pt: 'logo do outro lado da rua' },
      ],
    },
  ],

  'saude-farmacia': [
    {
      en: 'I have been having {X} {Y}.',
      pt: 'Estou tendo {X} {Y}.',
      xOptions: [
        { en: 'a bad cough', pt: 'uma tosse forte' },
        { en: 'a stomachache', pt: 'dor de estômago' },
        { en: 'back pain', pt: 'dor nas costas' },
        { en: 'a runny nose', pt: 'nariz escorrendo' },
        { en: 'a toothache', pt: 'dor de dente' },
        { en: 'dizziness', pt: 'tontura' },
      ],
      yOptions: [
        { en: 'since yesterday', pt: 'desde ontem' },
        { en: 'for two days', pt: 'há dois dias' },
        { en: 'this whole week', pt: 'esta semana inteira' },
      ],
    },
    {
      en: 'Do you sell {X} here?',
      pt: 'Vocês vendem {X} aqui?',
      xOptions: [
        { en: 'painkillers', pt: 'analgésicos' },
        { en: 'sunscreen', pt: 'protetor solar' },
        { en: 'band-aids', pt: 'curativos' },
        { en: 'eye drops', pt: 'colírio' },
        { en: 'cough syrup', pt: 'xarope para tosse' },
        { en: 'allergy medicine', pt: 'remédio para alergia' },
        { en: 'a thermometer', pt: 'termômetro' },
      ],
    },
  ],

  'social-amigos': [
    {
      en: 'Would you like to {X} {Y}?',
      pt: 'Você gostaria de {X} {Y}?',
      xOptions: [
        { en: 'go for a walk', pt: 'dar uma caminhada' },
        { en: 'watch a movie', pt: 'assistir a um filme' },
        { en: 'have lunch', pt: 'almoçar' },
        { en: 'grab a coffee', pt: 'tomar um café' },
        { en: 'have dinner', pt: 'jantar' },
      ],
      yOptions: [
        { en: 'with me today', pt: 'comigo hoje' },
        { en: 'this weekend', pt: 'neste fim de semana' },
        { en: 'tomorrow evening', pt: 'amanhã à noite' },
        { en: 'sometime soon', pt: 'qualquer dia desses' },
      ],
    },
    {
      en: 'I really enjoy {X}.',
      pt: 'Eu gosto muito de {X}.',
      xOptions: [
        { en: 'spending time with friends', pt: 'passar tempo com amigos' },
        { en: 'trying new restaurants', pt: 'experimentar novos restaurantes' },
        { en: 'traveling to new places', pt: 'viajar para lugares novos' },
        { en: 'learning new languages', pt: 'aprender novos idiomas' },
        { en: 'listening to podcasts', pt: 'ouvir podcasts' },
        { en: 'cooking on weekends', pt: 'cozinhar nos fins de semana' },
      ],
    },
  ],

  'expressoes-coringas': [
    {
      en: 'I am trying to {X}.',
      pt: 'Estou tentando {X}.',
      xOptions: [
        { en: 'practice my English every day', pt: 'praticar meu inglês todos os dias' },
        { en: 'save some money this month', pt: 'economizar algum dinheiro este mês' },
        { en: 'eat healthier', pt: 'comer de forma mais saudável' },
        { en: 'understand how this works', pt: 'entender como isso funciona' },
        { en: 'find a better solution', pt: 'encontrar uma solução melhor' },
        { en: 'improve my pronunciation', pt: 'melhorar minha pronúncia' },
        { en: 'stay focused today', pt: 'manter o foco hoje' },
      ],
    },
    {
      en: 'It really depends on {X}.',
      pt: 'Realmente depende {X}.',
      xOptions: [
        { en: 'the weather', pt: 'do clima' },
        { en: 'my schedule', pt: 'da minha agenda' },
        { en: 'the price', pt: 'do preço' },
        { en: 'what you prefer', pt: 'do que você preferir' },
        { en: 'how much time we have', pt: 'de quanto tempo temos' },
      ],
    },
    {
      en: 'To be honest, I think {X}.',
      pt: 'Para ser sincero, eu acho que {X}.',
      xOptions: [
        { en: 'that is a great idea', pt: 'essa é uma ótima ideia' },
        { en: 'we should wait a little bit', pt: 'deveríamos esperar um pouco' },
        { en: 'it is worth trying', pt: 'vale a pena tentar' },
        { en: 'we need more time', pt: 'precisamos de mais tempo' },
        { en: 'everything will work out', pt: 'tudo vai dar certo' },
      ],
    },
  ],
};

function expandTemplate(deckId: string, tpl: SentenceTemplate): Omit<AnkiCard, 'id'>[] {
  const results: Omit<AnkiCard, 'id'>[] = [];
  for (const x of tpl.xOptions) {
    if (tpl.yOptions && tpl.yOptions.length > 0) {
      for (const y of tpl.yOptions) {
        if (tpl.zOptions && tpl.zOptions.length > 0) {
          for (const z of tpl.zOptions) {
            results.push({
              deckId,
              english: tpl.en.replace('{X}', x.en).replace('{Y}', y.en).replace('{Z}', z.en),
              portuguese: tpl.pt.replace('{X}', x.pt).replace('{Y}', y.pt).replace('{Z}', z.pt),
              phonetic: '',
            });
          }
        } else {
          results.push({
            deckId,
            english: tpl.en.replace('{X}', x.en).replace('{Y}', y.en),
            portuguese: tpl.pt.replace('{X}', x.pt).replace('{Y}', y.pt),
            phonetic: '',
          });
        }
      }
    } else {
      results.push({
        deckId,
        english: tpl.en.replace('{X}', x.en),
        portuguese: tpl.pt.replace('{X}', x.pt),
        phonetic: '',
      });
    }
  }
  return results;
}

export function loadGeneratedCards(): AnkiCard[] {
  try {
    const raw = localStorage.getItem(GENERATED_CARDS_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.error(e);
  }
  return [];
}

export function saveGeneratedCards(cards: AnkiCard[]): void {
  localStorage.setItem(GENERATED_CARDS_KEY, JSON.stringify(cards));
}

/**
 * Generates up to `count` new unique cards for `deckId` (or mixed across all decks if 'all').
 */
export function generateNewCards(
  deckId: string,
  existingCards: AnkiCard[],
  count: number = 20
): AnkiCard[] {
  const existingEnglish = new Set(
    existingCards.map((c) => c.english.toLowerCase().trim())
  );

  const targetDecks =
    deckId === 'all' ? Object.keys(TEMPLATES_BY_DECK) : [deckId];

  const pool: Omit<AnkiCard, 'id'>[] = [];
  for (const dId of targetDecks) {
    const tpls = TEMPLATES_BY_DECK[dId] || [];
    for (const tpl of tpls) {
      pool.push(...expandTemplate(dId, tpl));
    }
  }

  const fresh = pool.filter(
    (item) => !existingEnglish.has(item.english.toLowerCase().trim())
  );

  for (let i = fresh.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [fresh[i], fresh[j]] = [fresh[j], fresh[i]];
  }

  const now = Date.now();
  return fresh.slice(0, count).map((item, idx) => ({
    ...item,
    id: `gen-${item.deckId}-${now}-${idx}-${Math.floor(Math.random() * 1000)}`,
  }));
}

/**
 * Automatically ensures every deck has at least `minNewPerDeck` unseen ('new') cards
 * so the user never runs out of phrases and never has to add anything manually.
 */
export function autoReplenishDecks(
  deckIds: string[],
  existingCards: AnkiCard[],
  srsStatusLookup: (cardId: string) => string | undefined,
  minNewPerDeck: number = 25
): AnkiCard[] {
  let currentCards = [...existingCards];
  const newlyAdded: AnkiCard[] = [];

  for (const deckId of deckIds) {
    const newCountInDeck = currentCards.filter(
      (c) => c.deckId === deckId && (!srsStatusLookup(c.id) || srsStatusLookup(c.id) === 'new')
    ).length;

    if (newCountInDeck < minNewPerDeck) {
      const needed = minNewPerDeck - newCountInDeck;
      const batch = generateNewCards(deckId, currentCards, needed);
      if (batch.length > 0) {
        currentCards = [...currentCards, ...batch];
        newlyAdded.push(...batch);
      }
    }
  }

  return newlyAdded;
}
