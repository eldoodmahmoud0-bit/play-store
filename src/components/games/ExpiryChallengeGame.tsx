import { useState } from 'react';
import { Calendar, Check, X, ArrowRight, ArrowLeft } from 'lucide-react';
import { Language } from '../../types';
import { EXPIRY_REF_DATE, EXPIRY_ROUNDS } from '../../data/gamesData';
import { UI_COPY } from '../../data/content';
import { playSound } from '../../utils/sound';

interface ExpiryChallengeGameProps {
  maxPoints: number;
  lang: Language;
  sound: boolean;
  onComplete: (earnedPoints: number, summary: string) => void;
}

export function ExpiryChallengeGame({
  maxPoints,
  lang,
  sound,
  onComplete,
}: ExpiryChallengeGameProps) {
  const [index, setIndex] = useState(0);
  const [pickedId, setPickedId] = useState<string | null>(null);
  const [correctCount, setCorrectCount] = useState(0);

  const round = EXPIRY_ROUNDS[index];
  const isLast = index === EXPIRY_ROUNDS.length - 1;
  const NextIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const choose = (id: string) => {
    if (pickedId) return;
    setPickedId(id);
    if (id === round.freshestId) {
      setCorrectCount((c) => c + 1);
      playSound('correct', sound);
    } else {
      playSound('wrong', sound);
    }
  };

  const handleNext = () => {
    playSound('click', sound);
    if (isLast) {
      const earned = Math.round((correctCount / EXPIRY_ROUNDS.length) * maxPoints);
      onComplete(
        earned,
        lang === 'ar'
          ? `اخترت العبوة الأحدث في ${correctCount} من ${EXPIRY_ROUNDS.length} جولات`
          : `Selected the freshest pack in ${correctCount} of ${EXPIRY_ROUNDS.length} rounds`
      );
      return;
    }
    setIndex((i) => i + 1);
    setPickedId(null);
  };

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#45625E]">
        <span className="inline-flex items-center gap-1.5 font-mono">
          <Calendar className="w-3.5 h-3.5 text-[#0A8378]" />
          {lang === 'ar' ? 'تاريخ اليوم:' : 'Today:'} {EXPIRY_REF_DATE}
        </span>
        <span className="tabular-nums">
          {index + 1} / {EXPIRY_ROUNDS.length} · {correctCount} {UI_COPY.game.correct[lang]}
        </span>
      </div>

      <div className="space-y-1.5">
        <p className="text-xs text-[#45625E]">{round.product[lang]}</p>
        <h3 className="text-xl font-bold text-[#0F2A27]">
          {lang === 'ar'
            ? 'أي عبوة هي الأحدث والأطول صلاحية؟'
            : 'Which pack has the freshest valid expiry date?'}
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {round.options.map((opt) => {
          const isBest = opt.id === round.freshestId;
          const isSelected = pickedId === opt.id;
          const isExpired = opt.date < EXPIRY_REF_DATE;

          let cls = 'bg-white border border-[#CBD5E1] hover:border-[#0A8378]';
          if (pickedId) {
            if (isBest) cls = 'bg-[#ECFDF5] border border-[#15803D]';
            else if (isSelected) cls = 'bg-[#FFF1F2] border border-[#BE123C]';
            else cls = 'bg-[#F8FAFC] border border-[#D5E6E3] opacity-70';
          }

          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => choose(opt.id)}
              disabled={pickedId !== null}
              className={`p-4 rounded-xl text-start transition-colors duration-150 space-y-2 cursor-pointer disabled:cursor-default ${cls}`}
            >
              <div className="flex items-center justify-between text-xs text-[#45625E]">
                <span className="font-mono">{opt.lot}</span>
                {pickedId && isBest && <Check className="w-4 h-4 text-[#15803D]" />}
                {pickedId && isSelected && !isBest && <X className="w-4 h-4 text-[#BE123C]" />}
              </div>
              <div className="font-mono text-lg font-bold tabular-nums text-[#0F2A27]">
                {opt.date}
              </div>
              {pickedId && (
                <div
                  className={`text-xs font-medium ${
                    isBest
                      ? 'text-[#15803D]'
                      : isExpired
                      ? 'text-[#BE123C]'
                      : 'text-[#B45309]'
                  }`}
                >
                  {isBest
                    ? lang === 'ar'
                      ? 'الأحدث'
                      : 'Freshest'
                    : isExpired
                    ? lang === 'ar'
                      ? 'منتهية الصلاحية'
                      : 'Expired'
                    : lang === 'ar'
                    ? 'صلاحية أقصر'
                    : 'Shorter shelf life'}
                </div>
              )}
            </button>
          );
        })}
      </div>

      {pickedId && (
        <div className="pt-4 border-t border-[#D5E6E3] flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-up">
          <div className="space-y-1">
            <p
              className={`text-sm font-bold ${
                pickedId === round.freshestId ? 'text-[#15803D]' : 'text-[#BE123C]'
              }`}
            >
              {pickedId === round.freshestId ? UI_COPY.game.correct[lang] : UI_COPY.game.wrong[lang]}
            </p>
            <p className="text-sm text-[#45625E]">{round.explanation[lang]}</p>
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
