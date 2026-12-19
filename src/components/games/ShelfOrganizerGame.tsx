import { useState } from 'react';
import { Check, X } from 'lucide-react';
import { Language } from '../../types';
import { SHELF_ITEMS, SHELF_ZONES, ShelfZone } from '../../data/gamesData';
import { UI_COPY } from '../../data/content';
import { playSound } from '../../utils/sound';

interface ShelfOrganizerGameProps {
  maxPoints: number;
  lang: Language;
  sound: boolean;
  onComplete: (earnedPoints: number, summary: string) => void;
}

export function ShelfOrganizerGame({ maxPoints, lang, sound, onComplete }: ShelfOrganizerGameProps) {
  const [index, setIndex] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [feedback, setFeedback] = useState<{ correct: boolean; chosen: ShelfZone } | null>(null);

  const item = SHELF_ITEMS[index];
  const isLast = index === SHELF_ITEMS.length - 1;

  const handleSort = (zoneId: ShelfZone) => {
    if (feedback) return;
    const isCorrect = zoneId === item.zone;
    setFeedback({ correct: isCorrect, chosen: zoneId });
    const nextCorrect = isCorrect ? correctCount + 1 : correctCount;
    if (isCorrect) {
      setCorrectCount(nextCorrect);
      playSound('correct', sound);
    } else {
      playSound('wrong', sound);
    }

    window.setTimeout(() => {
      if (isLast) {
        const earned = Math.round((nextCorrect / SHELF_ITEMS.length) * maxPoints);
        onComplete(
          earned,
          lang === 'ar'
            ? `رتبت ${nextCorrect} من ${SHELF_ITEMS.length} منتجات في الرف الصحيح`
            : `Sorted ${nextCorrect} of ${SHELF_ITEMS.length} items onto the right shelf`
        );
      } else {
        setIndex((i) => i + 1);
        setFeedback(null);
      }
    }, 650);
  };

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex items-center justify-between text-xs text-[#45625E]">
        <span className="tabular-nums">
          {index + 1} / {SHELF_ITEMS.length}
        </span>
        <span className="tabular-nums">
          {correctCount} {UI_COPY.game.correct[lang]}
        </span>
      </div>

      <div className="py-8 px-6 rounded-2xl bg-[#FEF4DA] text-center space-y-2">
        <p className="text-xs text-[#9A6324] font-medium">
          {lang === 'ar' ? 'اختر الرف المناسب لهذا المنتج' : 'Place this item on the correct shelf'}
        </p>
        <h3 className="text-2xl font-bold text-[#0F2A27]">{item.name[lang]}</h3>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {SHELF_ZONES.map((zone) => {
          let cls =
            'bg-white border border-[#CBD5E1] hover:border-[#0A8378] hover:bg-[#F4F9F8] text-[#0F2A27]';
          if (feedback) {
            if (zone.id === item.zone) {
              cls = 'bg-[#ECFDF5] border border-[#15803D] text-[#14532D]';
            } else if (zone.id === feedback.chosen && !feedback.correct) {
              cls = 'bg-[#FFF1F2] border border-[#BE123C] text-[#881337]';
            } else {
              cls = 'bg-[#F8FAFC] border border-[#D5E6E3] text-[#64748B] opacity-70';
            }
          }
          return (
            <button
              key={zone.id}
              type="button"
              onClick={() => handleSort(zone.id)}
              disabled={feedback !== null}
              className={`min-h-[76px] p-4 rounded-xl text-start transition-colors duration-150 flex flex-col justify-between cursor-pointer disabled:cursor-default ${cls}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-sm">{zone.label[lang]}</span>
                {feedback && zone.id === item.zone && (
                  <Check className="w-4 h-4 text-[#15803D] shrink-0" />
                )}
                {feedback && zone.id === feedback.chosen && !feedback.correct && (
                  <X className="w-4 h-4 text-[#BE123C] shrink-0" />
                )}
              </div>
              <span className="text-xs text-[#45625E]">{zone.hint[lang]}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
