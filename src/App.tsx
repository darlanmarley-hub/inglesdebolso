import { useState, useEffect, useMemo } from 'react';
import {
  AnkiCard,
  AnkiSettings,
  CardSRSState,
  DailyStudyLog,
  ReviewRating,
} from './types';
import { EVERYDAY_DECKS, EVERYDAY_CARDS } from './data/everydayDecks';
import {
  autoReplenishDecks,
  generateNewCards,
  loadGeneratedCards,
  saveGeneratedCards,
} from './lib/phraseGenerator';
import {
  activeSessionStorage,
  buildStudyQueue,
  calculateStreak,
  getDeckCounts,
  getLocalDateString,
  srsStorage,
} from './lib/srs';
import { AnkiHeader, AnkiTab } from './components/anki/AnkiHeader';
import { DecksView } from './components/anki/DecksView';
import { StudySessionView } from './components/anki/StudySessionView';
import { BrowserView } from './components/anki/BrowserView';
import { StatsView } from './components/anki/StatsView';
import { DeepStudyView } from './components/anki/DeepStudyView';
import { YouTubeImportView } from './components/anki/YouTubeImportView';
import { youtubeStorage } from './lib/youtube';

export function App() {
  const [activeTab, setActiveTab] = useState<AnkiTab>('decks');
  const [studyingDeckId, setStudyingDeckId] = useState<string | null>(
    () => activeSessionStorage.get()?.deckId || null
  );

  const [generatedCards, setGeneratedCards] = useState<AnkiCard[]>(() =>
    loadGeneratedCards()
  );
  const [ytDecks, setYtDecks] = useState(() => youtubeStorage.getDecks());
  const [ytCards, setYtCards] = useState<AnkiCard[]>(() =>
    youtubeStorage.getCards()
  );

  const allDecks = useMemo(
    () => [...EVERYDAY_DECKS, ...ytDecks],
    [ytDecks]
  );
  const allCards = useMemo(
    () => [...EVERYDAY_CARDS, ...generatedCards, ...ytCards],
    [generatedCards, ytCards]
  );

  const [srsMap, setSrsMap] = useState<Record<string, CardSRSState>>(() =>
    srsStorage.getSRSMap()
  );
  const [logs, setLogs] = useState<Record<string, DailyStudyLog>>(() =>
    srsStorage.getLogs()
  );
  const [settings, setSettings] = useState<AnkiSettings>(() =>
    srsStorage.getSettings()
  );

  useEffect(() => {
    srsStorage.saveSRSMap(srsMap);
  }, [srsMap]);

  useEffect(() => {
    srsStorage.saveSettings(settings);
  }, [settings]);

  useEffect(() => {
    saveGeneratedCards(generatedCards);
  }, [generatedCards]);

  useEffect(() => {
    youtubeStorage.saveDecks(ytDecks);
  }, [ytDecks]);

  useEffect(() => {
    youtubeStorage.saveCards(ytCards);
  }, [ytCards]);

  // Automatically replenish every deck with fresh mixed phrases so the user never runs out
  useEffect(() => {
    const added = autoReplenishDecks(
      EVERYDAY_DECKS.map((d) => d.id),
      allCards,
      (id) => srsMap[id]?.status,
      25
    );
    if (added.length > 0) {
      setGeneratedCards((prev) => [...prev, ...added]);
    }
  }, [srsMap]);

  const today = getLocalDateString();
  const streak = useMemo(() => calculateStreak(logs), [logs]);

  const totalCounts = useMemo(
    () =>
      getDeckCounts(
        'all',
        allCards,
        srsMap,
        settings.newCardsPerDay,
        today
      ),
    [allCards, srsMap, settings.newCardsPerDay, today]
  );

  const dueTodayCount = totalCounts.learningCount + totalCounts.reviewCount;

  useEffect(() => {
    if (!settings.reminderEnabled || dueTodayCount === 0) return;
    if (settings.lastReminderDate === today) return;
    if (typeof window === 'undefined' || !('Notification' in window)) return;
    if (Notification.permission !== 'granted') return;

    const now = new Date();
    const [remH, remM] = settings.reminderTime.split(':').map(Number);
    const nowMinutes = now.getHours() * 60 + now.getMinutes();
    const remMinutes = (remH || 9) * 60 + (remM || 0);

    if (nowMinutes >= remMinutes) {
      new Notification('Inglês de Bolso • Hora de revisar!', {
        body: `Você tem ${dueTodayCount} ${
          dueTodayCount === 1 ? 'frase' : 'frases'
        } para revisar hoje.`,
      });
      setSettings((prev) => ({ ...prev, lastReminderDate: today }));
    }
  }, [settings.reminderEnabled, settings.reminderTime, settings.lastReminderDate, dueTodayCount, today]);

  const handleStartDeck = (deckId: string) => {
    setStudyingDeckId(deckId);
  };

  const handleResetDeck = (deckId: string) => {
    const updated = srsStorage.resetDeckSRS(deckId, allCards);
    setSrsMap(updated);
  };

  const handleGenerateMore = (deckId: string): number => {
    const added = generateNewCards(deckId, allCards, 10);
    if (added.length > 0) {
      setGeneratedCards((prev) => [...prev, ...added]);
    }
    return added.length;
  };

  const handleGenerateMoreInSession = (deckId: string): AnkiCard[] => {
    const added = generateNewCards(deckId, allCards, 10);
    if (added.length > 0) {
      setGeneratedCards((prev) => [...prev, ...added]);
    }
    return added;
  };

  const handleYouTubeDeckCreated = (deck: any, cards: AnkiCard[]) => {
    setYtDecks((prev) => {
      const exists = prev.some((d) => d.id === deck.id);
      return exists ? prev : [deck, ...prev];
    });
    setYtCards((prev) => [
      ...prev.filter((c) => c.deckId !== deck.id),
      ...cards,
    ]);
  };

  const handleRateCard = (
    cardId: string,
    nextState: CardSRSState,
    rating: ReviewRating,
    elapsedSeconds: number
  ) => {
    setSrsMap((prev) => {
      const updated = {
        ...prev,
        [cardId]: nextState,
      };
      srsStorage.saveSRSMap(updated);
      return updated;
    });
    const updatedLogs = srsStorage.recordStudy(rating, elapsedSeconds);
    setLogs(updatedLogs);
  };

  const studyQueue = useMemo(() => {
    if (!studyingDeckId) return [];
    const currentSaved = activeSessionStorage.get();
    if (currentSaved && currentSaved.deckId === studyingDeckId && currentSaved.queueIds.length > 0) {
      const cardById = new Map(allCards.map((c) => [c.id, c]));
      const restored = currentSaved.queueIds
        .map((id) => cardById.get(id))
        .filter((c): c is AnkiCard => {
          if (!c) return false;
          const st = srsMap[c.id];
          // Keep only if still new or due today (not already scheduled for tomorrow+)
          return !st || st.status === 'new' || st.dueDate <= today;
        });
      if (restored.length > 0) return restored;
    }
    return buildStudyQueue(
      studyingDeckId,
      allCards,
      srsMap,
      settings.newCardsPerDay,
      today
    );
  }, [studyingDeckId]);

  const initialReviewedForSession = useMemo(() => {
    if (!studyingDeckId) return 0;
    const currentSaved = activeSessionStorage.get();
    return currentSaved?.deckId === studyingDeckId ? currentSaved.reviewedCount : 0;
  }, [studyingDeckId]);

  const studyingDeckName = useMemo(() => {
    if (!studyingDeckId) return '';
    if (studyingDeckId === 'all') return 'Todos os Baralhos';
    return (
      allDecks.find((d) => d.id === studyingDeckId)?.name || 'Baralho'
    );
  }, [studyingDeckId, allDecks]);

  return (
    <div className="min-h-screen bg-[#f3f4f6] text-slate-900 antialiased flex flex-col">
      <AnkiHeader
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setStudyingDeckId(null);
          setActiveTab(tab);
        }}
        settings={settings}
        onToggleAutoPlay={() =>
          setSettings((prev) => ({
            ...prev,
            autoPlayAudio: !prev.autoPlayAudio,
          }))
        }
        onOpenReminderSettings={() => {
          setStudyingDeckId(null);
          setActiveTab('stats');
        }}
        dueTodayCount={dueTodayCount}
        hideBottomNav={Boolean(studyingDeckId)}
      />

      <main className={`flex-1 w-full ${studyingDeckId ? 'pb-4' : 'pb-24 md:pb-10'}`}>
        {studyingDeckId ? (
          <StudySessionView
            deckId={studyingDeckId}
            deckName={studyingDeckName}
            decks={allDecks}
            initialQueue={studyQueue}
            initialReviewedCount={initialReviewedForSession}
            srsMap={srsMap}
            settings={settings}
            onRateCard={handleRateCard}
            onGenerateMoreInSession={handleGenerateMoreInSession}
            onFinish={() => {
              activeSessionStorage.clear();
              setStudyingDeckId(null);
            }}
          />
        ) : (
          <>
            {activeTab === 'decks' && (
              <DecksView
                decks={allDecks}
                cards={allCards}
                srsMap={srsMap}
                logs={logs}
                settings={settings}
                onStartDeck={handleStartDeck}
                onResetDeck={handleResetDeck}
                onGenerateMore={handleGenerateMore}
                onUpdateSettings={setSettings}
              />
            )}

            {activeTab === 'youtube' && (
              <YouTubeImportView
                existingCards={allCards}
                onDeckCreated={handleYouTubeDeckCreated}
                onStartDeck={handleStartDeck}
              />
            )}

            {activeTab === 'study' && <DeepStudyView />}

            {activeTab === 'browser' && (
              <BrowserView
                decks={allDecks}
                cards={allCards}
                srsMap={srsMap}
              />
            )}

            {activeTab === 'stats' && (
              <StatsView
                cards={allCards}
                srsMap={srsMap}
                logs={logs}
                streak={streak}
                settings={settings}
                onUpdateSettings={setSettings}
              />
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default App;
