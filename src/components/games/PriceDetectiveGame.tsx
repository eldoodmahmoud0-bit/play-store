import { useState } from 'react';
import { Check, X, ArrowRight, ArrowLeft } from 'lucide-react';
import { Language } from '../../types';
import { PRICE_DEALS } from '../../data/gamesData';
import { UI_COPY } from '../../data/content';
import { playSound } from '../../utils/sound';

interface PriceDetectiveGameProps {
  maxPoints: number;
  lang: Language;
  sound: boolean;
  onComplete: (earnedPoints: number, summary: string) => void;
}

export function PriceDetectiveGame({ maxPoints, lang, sound, onComplete }: PriceDetectiveGameProps) {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<'A' | 'B' | null>(null);
  const [correctCount, setCorrectCount] = useState(0);

  const deal = PRICE_DEALS[index];
  const unitA = deal.optionA.price / deal.optionA.amount;
  const unitB = deal.optionB.price / deal.optionB.amount;
  const best: 'A' | 'B' = unitA <= unitB ? 'A' : 'B';
  const isLast = index === PRICE_DEALS.length - 1;
  const NextIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const choose = (choice: 'A' | 'B') => {
    if (picked) return;
    setPicked(choice);
    if (choice === best) {
      setCorrectCount((c) => c + 1);
      playSound('correct', sound);
    } else {
      playSound('wrong', sound);
    }
  };

  const handleNext = () => {
    playSound('click', sound);
    if (isLast) {
      const earned = Math.round((correctCount / PRICE_DEALS.length) * maxPoints);
      onComplete(
        earned,
        lang === 'ar'
          ? `اكتشفت العرض الأوفر في ${correctCount} من ${PRICE_DEALS.length} مقارنات`
          : `Spotted the better deal in ${correctCount} of ${PRICE_DEALS.length} comparisons`
      );
      return;
    }
    setIndex((i) => i + 1);
    setPicked(null);
  };

  const renderCard = (side: 'A' | 'B') => {
    const opt = side === 'A' ? deal.optionA : deal.optionB;
    const unitPrice = side === 'A' ? unitA : unitB;
    const isThisBest = side === best;
    const isThisPicked = picked === side;

    let style = 'bg-white border border-[#CBD5E1] hover:border-[#0A8378]';
    if (picked) {
      if (isThisBest) {
        style = 'bg-[#ECFDF5] border border-[#15803D]';
      } else if (isThisPicked) {
        style = 'bg-[#FFF1F2] border border-[#BE123C]';
      } else {
        style = 'bg-[#F8FAFC] border border-[#D5E6E3] opacity-70';
      }
    }

    return (
      <button
        type="button"
        onClick={() => choose(side)}
        disabled={picked !== null}
        className={`p-5 rounded-2xl text-start transition-colors duration-150 space-y-3 cursor-pointer disabled:cursor-default ${style}`}
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-[#45625E]">
            {lang === 'ar' ? `الخيار ${side === 'A' ? 'أ' : 'ب'}` : `Option ${side}`}
          </span>
          {picked && isThisBest && <Check className="w-4 h-4 text-[#15803D]" />}
          {picked && isThisPicked && !isThisBest && <X className="w-4 h-4 text-[#BE123C]" />}
        </div>
        <div className="text-lg font-bold text-[#0F2A27]">{opt.label[lang]}</div>
        <div className="text-2xl font-bold font-mono tabular-nums text-[#0A8378]">{opt.price}</div>
        {picked && (
          <div className="pt-2 border-t border-black/10 text-xs text-[#334155] tabular-nums">
            {unitPrice.toFixed(0)} / {opt.unit[lang]}
          </div>
        )}
      </button>
    );
  };

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex items-center justify-between text-xs text-[#45625E]">
        <span className="tabular-nums">
          {UI_COPY.game.round[lang]} {index + 1} / {PRICE_DEALS.length}
        </span>
        <span className="tabular-nums">
          {correctCount} {UI_COPY.game.correct[lang]}
        </span>
      </div>

      <div className="space-y-1.5">
        <p className="text-xs text-[#45625E]">{deal.product[lang]}</p>
        <h3 className="text-xl font-bold text-[#0F2A27]">
          {lang === 'ar' ? 'أي عبوة تقدم سعراً أقل لكل وحدة؟' : 'Which pack offers the lower unit price?'}
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {renderCard('A')}
        {renderCard('B')}
      </div>

      {picked && (
        <div className="pt-4 border-t border-[#D5E6E3] flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-up">
          <div className="space-y-1">
            <p
              className={`text-sm font-bold ${
                picked === best ? 'text-[#15803D]' : 'text-[#BE123C]'
              }`}
            >
              {picked === best ? UI_COPY.game.correct[lang] : UI_COPY.game.wrong[lang]}
            </p>
            <p className="text-sm text-[#45625E]">{deal.explanation[lang]}</p>
          </div>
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
