import { useState } from 'react';
import { Check, X, ArrowRight, ArrowLeft } from 'lucide-react';
import { Language } from '../../types';
import { SHOPPING_PUZZLES } from '../../data/gamesData';
import { UI_COPY } from '../../data/content';
import { playSound } from '../../utils/sound';

interface ShoppingPuzzleGameProps {
  maxPoints: number;
  lang: Language;
  sound: boolean;
  onComplete: (earnedPoints: number, summary: string) => void;
}

export function ShoppingPuzzleGame({ maxPoints, lang, sound, onComplete }: ShoppingPuzzleGameProps) {
  const [index, setIndex] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [correctCount, setCorrectCount] = useState(0);

  const puzzle = SHOPPING_PUZZLES[index];
  const isLast = index === SHOPPING_PUZZLES.length - 1;
  const NextIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const choose = (id: string) => {
    if (selectedId) return;
    setSelectedId(id);
    if (id === puzzle.correctId) {
      setCorrectCount((c) => c + 1);
      playSound('correct', sound);
    } else {
      playSound('wrong', sound);
    }
  };

  const handleNext = () => {
    playSound('click', sound);
    if (isLast) {
      const earned = Math.round((correctCount / SHOPPING_PUZZLES.length) * maxPoints);
      onComplete(
        earned,
        lang === 'ar'
          ? `حللت ${correctCount} من ${SHOPPING_PUZZLES.length} ألغاز منطقية`
          : `Solved ${correctCount} of ${SHOPPING_PUZZLES.length} logic puzzles`
      );
      return;
    }
    setIndex((i) => i + 1);
    setSelectedId(null);
  };

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex items-center justify-between text-xs text-[#45625E]">
        <span className="tabular-nums">
          {index + 1} / {SHOPPING_PUZZLES.length}
        </span>
        <span className="tabular-nums">
          {correctCount} {UI_COPY.game.correct[lang]}
        </span>
      </div>

      <div className="p-5 rounded-2xl bg-[#E6F2FE] space-y-3">
        <h3 className="text-lg font-bold text-[#0F2A27]">{puzzle.title[lang]}</h3>
        <ul className="space-y-1.5 text-sm text-[#334155]">
          {puzzle.clues.map((clue, idx) => (
            <li key={idx} className="leading-relaxed">
              {idx + 1}. {clue[lang]}
            </li>
          ))}
        </ul>
      </div>

      <p className="text-base font-bold text-[#0F2A27]">{puzzle.question[lang]}</p>

      <div className="space-y-2.5">
        {puzzle.options.map((opt) => {
          const isBest = opt.id === puzzle.correctId;
          const isPicked = selectedId === opt.id;
          let cls = 'bg-white border border-[#CBD5E1] text-[#0F2A27] hover:border-[#0A8378]';
          if (selectedId) {
            if (isBest) cls = 'bg-[#ECFDF5] border border-[#15803D] text-[#14532D]';
            else if (isPicked) cls = 'bg-[#FFF1F2] border border-[#BE123C] text-[#881337]';
            else cls = 'bg-[#F8FAFC] border border-[#D5E6E3] text-[#64748B] opacity-70';
          }
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => choose(opt.id)}
              disabled={selectedId !== null}
              className={`w-full min-h-[52px] px-4 py-3 rounded-xl text-start font-semibold text-sm flex items-center justify-between gap-3 transition-colors cursor-pointer disabled:cursor-default ${cls}`}
            >
              <span>{opt.label[lang]}</span>
              {selectedId && isBest && <Check className="w-4 h-4 text-[#15803D] shrink-0" />}
              {selectedId && isPicked && !isBest && <X className="w-4 h-4 text-[#BE123C] shrink-0" />}
            </button>
          );
        })}
      </div>

      {selectedId && (
        <div className="pt-4 border-t border-[#D5E6E3] flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-up">
          <p className="text-sm text-[#45625E] leading-relaxed">{puzzle.explanation[lang]}</p>
          <button
            type="button"
            onClick={handleNext}
            className="px-5 py-2.5 rounded-xl bg-[#0A8378] hover:bg-[#0F6A62] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{isLast ? UI_COPY.game.finish[lang] : UI_COPY.game.next[lang]}</span>
            <NextIcon className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
