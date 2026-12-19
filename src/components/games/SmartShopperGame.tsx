import { useState } from 'react';
import { Check, ShoppingCart } from 'lucide-react';
import { Language } from '../../types';
import {
  SMART_SHOPPER_BUDGET,
  SMART_SHOPPER_ITEMS,
  SMART_SHOPPER_TARGET_COUNT,
} from '../../data/gamesData';
import { playSound } from '../../utils/sound';

interface SmartShopperGameProps {
  maxPoints: number;
  lang: Language;
  sound: boolean;
  onComplete: (earnedPoints: number, summary: string) => void;
}

export function SmartShopperGame({ maxPoints, lang, sound, onComplete }: SmartShopperGameProps) {
  const [selected, setSelected] = useState<string[]>([]);

  const pickedItems = SMART_SHOPPER_ITEMS.filter((i) => selected.includes(i.id));
  const totalCost = pickedItems.reduce((sum, i) => sum + i.price, 0);
  const remaining = SMART_SHOPPER_BUDGET - totalCost;
  const essentialCount = pickedItems.filter((i) => i.essential).length;
  const overBudget = totalCost > SMART_SHOPPER_BUDGET;

  const toggleItem = (id: string) => {
    playSound('click', sound);
    setSelected((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : prev.length < SMART_SHOPPER_TARGET_COUNT
        ? [...prev, id]
        : prev
    );
  };

  const handleSubmit = () => {
    const avgHealth =
      pickedItems.length > 0
        ? pickedItems.reduce((sum, i) => sum + i.healthScore, 0) / pickedItems.length
        : 0;
    const budgetBonus = overBudget ? 0.5 : 1;
    const ratio = Math.min(1, (avgHealth / 9.4) * budgetBonus);
    const earned = Math.max(10, Math.round(ratio * maxPoints));

    const summary =
      lang === 'ar'
        ? `اخترت ${essentialCount} من ${SMART_SHOPPER_TARGET_COUNT} منتجات أساسية بتكلفة ${totalCost} من ${SMART_SHOPPER_BUDGET}`
        : `Picked ${essentialCount} of ${SMART_SHOPPER_TARGET_COUNT} essentials for ${totalCost} / ${SMART_SHOPPER_BUDGET}`;
    onComplete(earned, summary);
  };

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="space-y-1.5">
        <h3 className="text-xl font-bold text-[#0F2A27]">
          {lang === 'ar'
            ? `كوّن سلة من ${SMART_SHOPPER_TARGET_COUNT} منتجات ضمن ميزانية ${SMART_SHOPPER_BUDGET}`
            : `Pick ${SMART_SHOPPER_TARGET_COUNT} items within a budget of ${SMART_SHOPPER_BUDGET}`}
        </h3>
        <p className="text-sm text-[#45625E]">
          {lang === 'ar'
            ? 'الأولوية للمنتجات الأساسية الصحية ذات القيمة العالية دون تجاوز الميزانية.'
            : 'Prioritize essential, nutritious staples without going over budget.'}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 py-3 px-4 rounded-xl bg-[#FEF4DA] text-sm">
        <div className="flex items-center gap-4 tabular-nums">
          <span>
            {lang === 'ar' ? 'السلة:' : 'Basket:'}{' '}
            <strong className="text-[#0F2A27]">
              {selected.length}/{SMART_SHOPPER_TARGET_COUNT}
            </strong>
          </span>
          <span aria-hidden="true" className="text-[#CBD5E1]">
            ·
          </span>
          <span className={overBudget ? 'text-[#BE123C] font-bold' : 'text-[#0F2A27]'}>
            {lang === 'ar' ? 'المصروف:' : 'Spent:'}{' '}
            <strong>{totalCost}</strong> / {SMART_SHOPPER_BUDGET}
          </span>
        </div>
        <span
          className={`text-xs font-semibold tabular-nums ${
            overBudget ? 'text-[#BE123C]' : 'text-[#15803D]'
          }`}
        >
          {overBudget
            ? lang === 'ar'
              ? `تجاوزت بـ ${Math.abs(remaining)}`
              : `Over by ${Math.abs(remaining)}`
            : lang === 'ar'
            ? `المتبقي ${remaining}`
            : `${remaining} left`}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {SMART_SHOPPER_ITEMS.map((item) => {
          const isPicked = selected.includes(item.id);
          const isDisabled = !isPicked && selected.length >= SMART_SHOPPER_TARGET_COUNT;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggleItem(item.id)}
              disabled={isDisabled}
              className={`p-3.5 rounded-xl border text-start transition-colors duration-150 flex flex-col justify-between gap-2 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
                isPicked
                  ? 'bg-[#E0F5F1] border-[#0A8378] text-[#0F2A27]'
                  : 'bg-white border-[#D5E6E3] hover:border-[#0A8378] text-[#0F2A27]'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <span className="font-semibold text-sm leading-snug">{item.name[lang]}</span>
                {isPicked && <Check className="w-4 h-4 shrink-0 text-[#0A8378]" />}
              </div>
              <div className="flex items-center justify-between text-xs text-[#45625E] pt-1">
                <span>{item.note[lang]}</span>
                <span className="font-mono font-bold text-[#0F2A27] tabular-nums shrink-0 ms-2">
                  {item.price}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      <div className="pt-4 border-t border-[#D5E6E3] flex items-center justify-end">
        <button
          type="button"
          onClick={handleSubmit}
          disabled={selected.length < SMART_SHOPPER_TARGET_COUNT}
          className="px-5 py-2.5 rounded-xl bg-[#0A8378] hover:bg-[#0F6A62] disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <ShoppingCart className="w-4 h-4" />
          <span>{lang === 'ar' ? 'تقييم السلة' : 'Evaluate Basket'}</span>
        </button>
      </div>
    </div>
  );
}
