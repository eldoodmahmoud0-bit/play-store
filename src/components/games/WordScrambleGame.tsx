import { useMemo, useState } from 'react';
import { Lightbulb, RotateCcw, Check, X, ArrowRight, ArrowLeft } from 'lucide-react';
import { Language } from '../../types';
import { SCRAMBLE_WORDS } from '../../data/gamesData';
import { UI_COPY } from '../../data/content';
import { playSound } from '../../utils/sound';

function shuffleChars(word: string): { id: number; char: string }[] {
  const chars = Array.from(word);
  const shuffled = [...chars];
  for (let pass = 0; pass < 3; pass++) {
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    if (shuffled.join('') !== word) break;
  }
  if (shuffled.join('') === word && shuffled.length > 1) {
    [shuffled[0], shuffled[1]] = [shuffled[1], shuffled[0]];
  }
  return shuffled.map((char, id) => ({ id, char }));
}

interface WordScrambleGameProps {
  maxPoints: number;
  lang: Language;
  sound: boolean;
  onComplete: (earnedPoints: number, summary: string) => void;
}

export function WordScrambleGame({ maxPoints, lang, sound, onComplete }: WordScrambleGameProps) {
  const [index, setIndex] = useState(0);
  const [pickedIds, setPickedIds] = useState<number[]>([]);
  const [showHint, setShowHint] = useState(false);
  const [status, setStatus] = useState<'playing' | 'correct' | 'wrong'>('playing');
  const [solvedCount, setSolvedCount] = useState(0);

  const entry = SCRAMBLE_WORDS[index];
  const target = entry.word[lang];
  const tiles = useMemo(() => shuffleChars(target), [target]);
  const built = pickedIds.map((id) => tiles.find((t) => t.id === id)?.char ?? '').join('');
  const isLast = index === SCRAMBLE_WORDS.length - 1;
  const NextIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const pickTile = (id: number) => {
    if (status !== 'playing' || pickedIds.includes(id)) return;
    playSound('click', sound);
    const next = [...pickedIds, id];
    setPickedIds(next);

    if (next.length === tiles.length) {
      const candidate = next.map((tid) => tiles.find((t) => t.id === tid)?.char ?? '').join('');
      if (candidate === target) {
        setStatus('correct');
        setSolvedCount((c) => c + 1);
        playSound('correct', sound);
      } else {
        setStatus('wrong');
        playSound('wrong', sound);
      }
    }
  };

  const resetAttempt = () => {
    playSound('click', sound);
    setPickedIds([]);
    setStatus('playing');
  };

  const handleNext = () => {
    playSound('click', sound);
    if (isLast) {
      const earned = Math.round((solvedCount / SCRAMBLE_WORDS.length) * maxPoints);
      onComplete(
        earned,
        lang === 'ar'
          ? `فككت رموز ${solvedCount} من ${SCRAMBLE_WORDS.length} كلمات`
          : `Unscrambled ${solvedCount} of ${SCRAMBLE_WORDS.length} grocery words`
      );
      return;
    }
    setIndex((i) => i + 1);
    setPickedIds([]);
    setShowHint(false);
    setStatus('playing');
  };

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex items-center justify-between text-xs text-[#45625E]">
        <span className="tabular-nums">
          {index + 1} / {SCRAMBLE_WORDS.length}
        </span>
        <span className="tabular-nums">
          {solvedCount} {UI_COPY.game.correct[lang]}
        </span>
      </div>

      <div className="space-y-1.5 text-center">
        <h3 className="text-xl font-bold text-[#0F2A27]">
          {lang === 'ar' ? 'رتّب الحروف لاكتشاف اسم المنتج' : 'Tap the letters to spell the grocery item'}
        </h3>
        {showHint && (
          <p className="text-sm text-[#0A8378] font-medium pt-1 animate-fade-up">
            {entry.hint[lang]}
          </p>
        )}
      </div>

      {/* Answer slots */}
      <div
        className="flex items-center justify-center gap-2 flex-wrap"
        dir={lang === 'ar' ? 'rtl' : 'ltr'}
      >
        {tiles.map((_, slotIdx) => {
          const id = pickedIds[slotIdx];
          const ch = id !== undefined ? tiles.find((t) => t.id === id)?.char : '';
          let borderCls = 'border-[#CBD5E1] bg-[#F8FAFC] text-[#0F2A27]';
          if (status === 'correct') borderCls = 'border-[#15803D] bg-[#ECFDF5] text-[#14532D]';
          if (status === 'wrong') borderCls = 'border-[#BE123C] bg-[#FFF1F2] text-[#881337]';
          return (
            <div
              key={slotIdx}
              className={`w-12 h-14 rounded-xl border-2 flex items-center justify-center text-xl font-bold ${borderCls}`}
            >
              {ch}
            </div>
          );
        })}
      </div>

      {/* Letter pool */}
      <div className="flex items-center justify-center gap-2.5 flex-wrap">
        {tiles.map((tile) => {
          const used = pickedIds.includes(tile.id);
          return (
            <button
              key={tile.id}
              type="button"
              onClick={() => pickTile(tile.id)}
              disabled={used || status !== 'playing'}
              className={`w-12 h-12 rounded-xl border text-lg font-bold transition-all duration-150 cursor-pointer disabled:cursor-default ${
                used
                  ? 'opacity-25 bg-[#F1F5F9] border-[#D5E6E3] text-[#94A3B8]'
                  : 'bg-white border-[#0A8378]/40 text-[#0F2A27] hover:bg-[#E0F5F1] hover:border-[#0A8378]'
              }`}
            >
              {tile.char}
            </button>
          );
        })}
      </div>

      <div className="pt-4 border-t border-[#D5E6E3] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowHint((h) => !h)}
            className="px-3.5 py-2 rounded-lg bg-[#E6F2FE] hover:bg-[#D5E6E3] text-[#3B5978] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Lightbulb className="w-3.5 h-3.5" />
            <span>{UI_COPY.game.hint[lang]}</span>
          </button>
          <button
            type="button"
            onClick={resetAttempt}
            className="px-3.5 py-2 rounded-lg bg-white border border-[#CBD5E1] hover:bg-[#F8FAFC] text-[#45625E] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? 'مسح' : 'Clear'}</span>
          </button>
        </div>

        {status === 'correct' && (
          <div className="flex items-center gap-3 animate-fade-up">
            <span className="text-sm font-bold text-[#15803D] inline-flex items-center gap-1">
              <Check className="w-4 h-4" />
              {built}
            </span>
            <button
              type="button"
              onClick={handleNext}
              className="px-5 py-2.5 rounded-xl bg-[#0A8378] hover:bg-[#0F6A62] text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              <span>{isLast ? UI_COPY.game.finish[lang] : UI_COPY.game.next[lang]}</span>
              <NextIcon className="w-4 h-4" />
            </button>
          </div>
        )}

        {status === 'wrong' && (
          <div className="flex items-center gap-3 animate-fade-up">
            <span className="text-sm font-bold text-[#BE123C] inline-flex items-center gap-1">
              <X className="w-4 h-4" />
              {lang === 'ar' ? 'ترتيب غير صحيح — حاول مجدداً' : 'Not quite — clear and retry'}
            </span>
            <button
              type="button"
              onClick={handleNext}
              className="px-4 py-2 rounded-lg bg-[#D5E6E3] hover:bg-[#CBD5E1] text-[#0F2A27] text-xs font-semibold cursor-pointer"
            >
              {lang === 'ar' ? 'تخطي' : 'Skip'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
