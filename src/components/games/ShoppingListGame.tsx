import { useState } from 'react';
import { Check, ListChecks } from 'lucide-react';
import { Language } from '../../types';
import { LIST_MISSION } from '../../data/gamesData';
import { playSound } from '../../utils/sound';

interface ShoppingListGameProps {
  maxPoints: number;
  lang: Language;
  sound: boolean;
  onComplete: (earnedPoints: number, summary: string) => void;
}

export function ShoppingListGame({ maxPoints, lang, sound, onComplete }: ShoppingListGameProps) {
  const [selected, setSelected] = useState<string[]>([]);

  const requiredItems = LIST_MISSION.items.filter((i) => i.required);
  const pickedItems = LIST_MISSION.items.filter((i) => selected.includes(i.id));
  const totalPrice = pickedItems.reduce((sum, i) => sum + i.price, 0);
  const overBudget = totalPrice > LIST_MISSION.budget;

  const toggle = (id: string) => {
    playSound('click', sound);
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleCheck = () => {
    const reqPicked = requiredItems.filter((i) => selected.includes(i.id)).length;
    const wrongPicked = pickedItems.filter((i) => !i.required).length;
    const rawRatio = Math.max(0, (reqPicked - wrongPicked * 0.5) / requiredItems.length);
    const budgetFactor = overBudget ? 0.75 : 1;
    const earned = Math.max(10, Math.round(rawRatio * budgetFactor * maxPoints));
    onComplete(
      earned,
      lang === 'ar'
        ? `جمعت ${reqPicked} من ${requiredItems.length} مكونات أساسية وأخطاء: ${wrongPicked}`
        : `Collected ${reqPicked}/${requiredItems.length} recipe items · ${wrongPicked} extras`
    );
  };

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs text-[#3B5978] font-medium">
            {lang === 'ar' ? 'المهمة' : 'Meal mission'}
          </p>
          <h3 className="text-xl font-bold text-[#0F2A27]">{LIST_MISSION.title[lang]}</h3>
          <p className="text-sm text-[#45625E]">
            {lang === 'ar'
              ? 'اختر المكونات الأربعة المطلوبة للوصفة فقط دون تجاوز الميزانية.'
              : 'Select only the 4 ingredients needed for the recipe within budget.'}
          </p>
        </div>
        <div className="text-sm tabular-nums bg-[#E6F2FE] px-4 py-2.5 rounded-xl">
          <span className="text-[#45625E]">{lang === 'ar' ? 'الإجمالي:' : 'Total:'}</span>{' '}
          <strong className={overBudget ? 'text-[#BE123C]' : 'text-[#0F2A27]'}>{totalPrice}</strong>{' '}
          / {LIST_MISSION.budget}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {LIST_MISSION.items.map((item) => {
          const isOn = selected.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggle(item.id)}
              className={`min-h-[54px] px-4 py-3 rounded-xl border text-start flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                isOn
                  ? 'bg-[#E0F5F1] border-[#0A8378] text-[#0F2A27]'
                  : 'bg-white border-[#CBD5E1] hover:border-[#0A8378] text-[#0F2A27]'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <span
                  className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${
                    isOn ? 'bg-[#0A8378] border-[#0A8378] text-white' : 'border-[#CBD5E1]'
                  }`}
                >
                  {isOn && <Check className="w-3.5 h-3.5" />}
                </span>
                <span className="font-semibold text-sm">{item.name[lang]}</span>
              </span>
              <span className="font-mono text-sm font-semibold tabular-nums text-[#45625E]">
                {item.price}
              </span>
            </button>
          );
        })}
      </div>

      <div className="pt-4 border-t border-[#D5E6E3] flex items-center justify-between gap-4">
        <span className="text-xs text-[#45625E] tabular-nums">
          {lang === 'ar'
            ? `العناصر المختارة: ${selected.length}`
            : `Items selected: ${selected.length}`}
        </span>
        <button
          type="button"
          onClick={handleCheck}
          disabled={selected.length === 0}
          className="px-5 py-2.5 rounded-xl bg-[#0A8378] hover:bg-[#0F6A62] disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
        >
          <ListChecks className="w-4 h-4" />
          <span>{lang === 'ar' ? 'تحقق من القائمة' : 'Check Shopping List'}</span>
        </button>
      </div>
    </div>
  );
}
