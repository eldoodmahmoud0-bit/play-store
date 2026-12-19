import { useState } from 'react';
import { Check, X, ArrowRight, ArrowLeft } from 'lucide-react';
import { Language } from '../../types';
import { MultiChoiceQuestion } from '../../data/gamesData';
import { UI_COPY } from '../../data/content';
import { playSound } from '../../utils/sound';

interface QuizGameProps {
  questions: MultiChoiceQuestion[];
  maxPoints: number;
  lang: Language;
  sound: boolean;
  onComplete: (earnedPoints: number, summary: string) => void;
}

export function QuizGame({ questions, maxPoints, lang, sound, onComplete }: QuizGameProps) {
  const [index, setIndex] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [correctCount, setCorrectCount] = useState(0);

  const current = questions[index];
  const isAnswered = selectedId !== null;
  const isCorrect = selectedId === current.correctId;
  const isLast = index === questions.length - 1;
  const NextIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const handleSelect = (optId: string) => {
    if (isAnswered) return;
    setSelectedId(optId);
    if (optId === current.correctId) {
      setCorrectCount((c) => c + 1);
      playSound('correct', sound);
    } else {
      playSound('wrong', sound);
    }
  };

  const handleNext = () => {
    playSound('click', sound);
    if (isLast) {
      const earned = Math.round((correctCount / questions.length) * maxPoints);
      const summary =
        lang === 'ar'
          ? `أجبت إجابة صحيحة عن ${correctCount} من ${questions.length} أسئلة`
          : `Answered ${correctCount} of ${questions.length} questions correctly`;
      onComplete(earned, summary);
      return;
    }
    setIndex((i) => i + 1);
    setSelectedId(null);
  };

  const progressPct = Math.round(((index + (isAnswered ? 1 : 0)) / questions.length) * 100);

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs text-[#45625E]">
          <span className="tabular-nums">
            {UI_COPY.game.round[lang]} {index + 1} / {questions.length}
          </span>
          <span className="tabular-nums">
            {correctCount} {UI_COPY.game.correct[lang]}
          </span>
        </div>
        <div className="h-1.5 w-full bg-[#D5E6E3] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#0A8378] transition-transform duration-200 origin-left"
            style={{
              transform: `scaleX(${progressPct / 100})`,
              transformOrigin: lang === 'ar' ? 'right' : 'left',
            }}
          />
        </div>
      </div>

      <div className="space-y-2">
        {(current.tag || current.aisleCode) && (
          <div className="flex items-center gap-2 text-xs text-[#45625E]">
            {current.tag && <span>{current.tag[lang]}</span>}
            {current.tag && current.aisleCode && <span aria-hidden="true">·</span>}
            {current.aisleCode && (
              <span className="font-mono text-[#0A8378] font-medium">{current.aisleCode}</span>
            )}
          </div>
        )}
        <h3 className="text-xl font-bold text-[#0F2A27] leading-snug text-balance">
          {current.prompt[lang]}
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {current.options.map((opt) => {
          const isThisSelected = selectedId === opt.id;
          const isThisCorrect = opt.id === current.correctId;

          let classes =
            'bg-white border border-[#CBD5E1] text-[#0F2A27] hover:border-[#0A8378] hover:bg-[#F4F9F8]';
          if (isAnswered) {
            if (isThisCorrect) {
              classes = 'bg-[#ECFDF5] border border-[#15803D] text-[#14532D]';
            } else if (isThisSelected && !isThisCorrect) {
              classes = 'bg-[#FFF1F2] border border-[#BE123C] text-[#881337]';
            } else {
              classes = 'bg-[#F8FAFC] border border-[#D5E6E3] text-[#64748B] opacity-70';
            }
          }

          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => handleSelect(opt.id)}
              disabled={isAnswered}
              className={`min-h-[56px] px-4 py-3 rounded-xl text-start font-semibold text-sm transition-colors duration-150 flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default ${classes}`}
            >
              <span>{opt.label[lang]}</span>
              {isAnswered && isThisCorrect && <Check className="w-4 h-4 shrink-0 text-[#15803D]" />}
              {isAnswered && isThisSelected && !isThisCorrect && (
                <X className="w-4 h-4 shrink-0 text-[#BE123C]" />
              )}
            </button>
          );
        })}
      </div>

      {isAnswered && (
        <div className="pt-4 border-t border-[#D5E6E3] flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-up">
          <div className="space-y-1">
            <p
              className={`text-sm font-bold flex items-center gap-1.5 ${
                isCorrect ? 'text-[#15803D]' : 'text-[#BE123C]'
              }`}
            >
              {isCorrect ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
              {isCorrect ? UI_COPY.game.correct[lang] : UI_COPY.game.wrong[lang]}
            </p>
            <p className="text-sm text-[#45625E] leading-relaxed">{current.explanation[lang]}</p>
          </div>
          <button
            type="button"
            onClick={handleNext}
            className="px-5 py-2.5 rounded-xl bg-[#0A8378] hover:bg-[#0F6A62] text-white text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{isLast ? UI_COPY.game.finish[lang] : UI_COPY.game.next[lang]}</span>
            <NextIcon className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
