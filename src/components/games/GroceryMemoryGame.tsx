import { useEffect, useState } from 'react';
import { Milk, Apple, Croissant, Egg, Carrot, Coffee, ShoppingBag } from 'lucide-react';
import { Language } from '../../types';
import { MEMORY_PAIRS, MemoryPair } from '../../data/gamesData';
import { playSound } from '../../utils/sound';

interface CardItem {
  uid: string;
  pair: MemoryPair;
}

function createDeck(): CardItem[] {
  const doubled: CardItem[] = [];
  MEMORY_PAIRS.forEach((pair) => {
    doubled.push({ uid: `${pair.id}-a`, pair });
    doubled.push({ uid: `${pair.id}-b`, pair });
  });
  for (let i = doubled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [doubled[i], doubled[j]] = [doubled[j], doubled[i]];
  }
  return doubled;
}

function PairIcon({ iconKey }: { iconKey: MemoryPair['iconKey'] }) {
  const cls = 'w-7 h-7 text-[#0A8378]';
  switch (iconKey) {
    case 'milk':
      return <Milk className={cls} strokeWidth={1.7} />;
    case 'apple':
      return <Apple className="w-7 h-7 text-[#BE123C]" strokeWidth={1.7} />;
    case 'croissant':
      return <Croissant className="w-7 h-7 text-[#9A6324]" strokeWidth={1.7} />;
    case 'egg':
      return <Egg className="w-7 h-7 text-[#B45309]" strokeWidth={1.7} />;
    case 'carrot':
      return <Carrot className="w-7 h-7 text-[#C2410C]" strokeWidth={1.7} />;
    case 'coffee':
      return <Coffee className="w-7 h-7 text-[#3B5978]" strokeWidth={1.7} />;
  }
}

interface GroceryMemoryGameProps {
  maxPoints: number;
  lang: Language;
  sound: boolean;
  onComplete: (earnedPoints: number, summary: string) => void;
}

export function GroceryMemoryGame({ maxPoints, lang, sound, onComplete }: GroceryMemoryGameProps) {
  const [deck] = useState<CardItem[]>(() => createDeck());
  const [flipped, setFlipped] = useState<string[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [locked, setLocked] = useState(false);

  useEffect(() => {
    if (matched.length === MEMORY_PAIRS.length) {
      const timer = window.setTimeout(() => {
        const penalty = Math.max(0, moves - MEMORY_PAIRS.length) * 2;
        const earned = Math.max(15, maxPoints - penalty);
        onComplete(
          earned,
          lang === 'ar'
            ? `أنهيت مطابقة جميع الأزواج خلال ${moves} محاولة`
            : `Matched all ${MEMORY_PAIRS.length} pairs in ${moves} moves`
        );
      }, 450);
      return () => window.clearTimeout(timer);
    }
  }, [matched.length, moves, maxPoints, lang, onComplete]);

  const handleFlip = (card: CardItem) => {
    if (locked || flipped.includes(card.uid) || matched.includes(card.pair.id)) return;
    playSound('flip', sound);
    const nextFlipped = [...flipped, card.uid];
    setFlipped(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      setLocked(true);
      const first = deck.find((c) => c.uid === nextFlipped[0]);
      const second = deck.find((c) => c.uid === nextFlipped[1]);
      if (first && second && first.pair.id === second.pair.id) {
        window.setTimeout(() => {
          playSound('match', sound);
          setMatched((prev) => [...prev, first.pair.id]);
          setFlipped([]);
          setLocked(false);
        }, 320);
      } else {
        window.setTimeout(() => {
          setFlipped([]);
          setLocked(false);
        }, 720);
      }
    }
  };

  return (
    <div className="space-y-5 animate-fade-up">
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-[#45625E]">
        <h3 className="text-lg font-bold text-[#0F2A27]">
          {lang === 'ar' ? 'طابق جميع أزواج البقالة المتشابهة' : 'Match all 6 grocery card pairs'}
        </h3>
        <div className="flex items-center gap-3 text-xs tabular-nums">
          <span>
            {lang === 'ar' ? 'الأزواج:' : 'Matched:'} <strong>{matched.length}/{MEMORY_PAIRS.length}</strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            {lang === 'ar' ? 'المحاولات:' : 'Moves:'} <strong>{moves}</strong>
          </span>
        </div>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
        {deck.map((card) => {
          const isMatched = matched.includes(card.pair.id);
          const isOpen = isMatched || flipped.includes(card.uid);
          return (
            <button
              key={card.uid}
              type="button"
              onClick={() => handleFlip(card)}
              className="memory-card aspect-square w-full cursor-pointer"
              aria-label={isOpen ? card.pair.label[lang] : lang === 'ar' ? 'بطاقة مغلقة' : 'Hidden card'}
            >
              <div className={`memory-card-inner ${isOpen ? 'is-flipped' : ''}`}>
                <div className="memory-card-face rounded-xl bg-[#E6F2FE] border border-[#CBD5E1] hover:border-[#0A8378] flex items-center justify-center transition-colors">
                  <ShoppingBag className="w-6 h-6 text-[#3B5978]/60" strokeWidth={1.6} />
                </div>
                <div
                  className={`memory-card-face memory-card-back rounded-xl border flex flex-col items-center justify-center gap-1.5 ${
                    isMatched ? 'border-[#15803D]' : 'border-[#0A8378]'
                  }`}
                  style={{ backgroundColor: card.pair.tint }}
                >
                  <PairIcon iconKey={card.pair.iconKey} />
                  <span className="text-xs font-bold text-[#0F2A27]">{card.pair.label[lang]}</span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
