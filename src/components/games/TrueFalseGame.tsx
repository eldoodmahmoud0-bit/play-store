import { useState } from 'react';
import { Check, X, ArrowRight, ArrowLeft } from 'lucide-react';
import { Language } from '../../types';
import { TRUE_FALSE_QUESTIONS } from '../../data/gamesData';
import { UI_COPY } from '../../data/content';
import { playSound } from '../../utils/sound';

interface TrueFalseGameProps {
  maxPoints: number;
  lang: Language;
  sound: boolean;
  onComplete: (earnedPoints: number, summary: string) => void;
}

export function TrueFalseGame({ maxPoints, lang, sound, onComplete }: TrueFalseGameProps) {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<boolean | null>(null);
  const [correctCount, setCorrectCount] = useState(0);

  const q = TRUE_FALSE_QUESTIONS[index];
  const isLast = index === TRUE_FALSE_QUESTIONS.length - 1;
  const NextIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const choose = (val: boolean) => {
    if (picked !== null) return;
    setPicked(val);
    if (val === q.answer) {
      setCorrectCount((c) => c + 1);
      playSound('correct', sound);
    } else {
      playSound('wrong', sound);
    }
  };

  const handleNext = () => {
    playSound('click', sound);
    if (isLast) {
      const earned = Math.round((correctCount / TRUE_FALSE_QUESTIONS.length) * maxPoints);
      onComplete(
        earned,
        lang === 'ar'
          ? `أصبت في ${correctCount} من ${TRUE_FALSE_QUESTIONS.length} عبارات`
          : `Got ${correctCount} of ${TRUE_FALSE_QUESTIONS.length} statements right`
      );
      return;
    }
    setIndex((i) => i + 1);
    setPicked(null);
  };

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex items-center justify-between text-xs text-[#45625E]">
        <span className="tabular-nums">
          {index + 1} / {TRUE_FALSE_QUESTIONS.length}
        </span>
        <span className="tabular-nums">
          {correctCount} {UI_COPY.game.correct[lang]}
        </span>
      </div>

      <div className="py-8 px-6 rounded-2xl bg-[#E6F2FE] text-center">
        <h3 className="text-xl font-bold text-[#0F2A27] leading-relaxed text-balance">
          {q.statement[lang]}
        </h3>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {[
          { value: true, label: lang === 'ar' ? 'صح' : 'True', icon: Check },
          { value: false, label: lang === 'ar' ? 'خطأ' : 'False', icon: X },
        ].map((btn) => {
          const Icon = btn.icon;
          const isThisCorrect = btn.value === q.answer;
          const isThisPicked = picked === btn.value;

          let cls = 'bg-white border border-[#CBD5E1] text-[#0F2A27] hover:border-[#0A8378]';
          if (picked !== null) {
            if (isThisCorrect) cls = 'bg-[#ECFDF5] border border-[#15803D] text-[#14532D]';
            else if (isThisPicked) cls = 'bg-[#FFF1F2] border border-[#BE123C] text-[#881337]';
            else cls = 'bg-[#F8FAFC] border border-[#D5E6E3] text-[#64748B] opacity-70';
          }

          return (
            <button
              key={String(btn.value)}
              type="button"
              onClick={() => choose(btn.value)}
              disabled={picked !== null}
              className={`min-h-[68px] rounded-xl text-base font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:cursor-default ${cls}`}
            >
              <Icon className="w-5 h-5" />
              <span>{btn.label}</span>
            </button>
          );
        })}
      </div>

      {picked !== null && (
        <div className="pt-4 border-t border-[#D5E6E3] flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-up">
          <div className="space-y-1">
            <p
              className={`text-sm font-bold ${
                picked === q.answer ? 'text-[#15803D]' : 'text-[#BE123C]'
              }`}
            >
              {picked === q.answer ? UI_COPY.game.correct[lang] : UI_COPY.game.wrong[lang]}
            </p>
            <p className="text-sm text-[#45625E]">{q.explanation[lang]}</p>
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
