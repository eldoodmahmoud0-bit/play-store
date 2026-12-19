import { FormEvent, useState } from 'react';
import { QrCode, Check, ChevronDown, ChevronUp } from 'lucide-react';
import { Language, QrItem } from '../types';
import { UI_COPY } from '../data/content';
import { BarcodeGraphic } from './BarcodeGraphic';

interface QrPanelProps {
  qrItems: QrItem[];
  doneQR: string[];
  lang: Language;
  onVerify: (rawCode: string) => boolean;
}

export function QrPanel({ qrItems, doneQR, lang, onVerify }: QrPanelProps) {
  const [inputCode, setInputCode] = useState('');
  const [showCodes, setShowCodes] = useState(true);

  const activeItems = qrItems.filter((item) => item.active !== false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!inputCode.trim()) return;
    const success = onVerify(inputCode);
    if (success) {
      setInputCode('');
    }
  };

  return (
    <section
      id="qr-section"
      className="bg-white rounded-2xl border border-[#D5E6E3] p-5 sm:p-6 space-y-4"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <QrCode className="w-5 h-5 text-[#0A8378] shrink-0" />
            <h2 className="text-base sm:text-lg font-bold text-[#0F2A27]">
              {UI_COPY.qr.heading[lang]}
            </h2>
            <span className="text-xs text-[#45625E] tabular-nums">
              · {doneQR.length}/{activeItems.length}
            </span>
          </div>
          <p className="text-sm text-[#45625E] max-w-xl">{UI_COPY.qr.desc[lang]}</p>
        </div>

        <form onSubmit={handleSubmit} className="flex items-center gap-2 shrink-0">
          <input
            type="text"
            value={inputCode}
            onChange={(e) => setInputCode(e.target.value)}
            placeholder={UI_COPY.qr.placeholder}
            dir="ltr"
            aria-label={UI_COPY.qr.heading[lang]}
            className="w-40 sm:w-44 h-11 px-3.5 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] text-sm font-mono uppercase text-[#0F2A27] focus:bg-white focus:border-[#0A8378] transition-colors"
          />
          <button
            type="submit"
            className="h-11 px-4 rounded-xl bg-[#0A8378] hover:bg-[#0F6A62] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {UI_COPY.qr.verifyBtn[lang]}
          </button>
        </form>
      </div>

      <div className="pt-1 border-t border-[#F1F5F9]">
        <button
          type="button"
          onClick={() => setShowCodes((v) => !v)}
          className="text-xs font-semibold text-[#0A8378] hover:text-[#0F6A62] inline-flex items-center gap-1.5 py-1 cursor-pointer"
        >
          <span>{showCodes ? UI_COPY.qr.hideDirectory[lang] : UI_COPY.qr.showDirectory[lang]}</span>
          {showCodes ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>

        {showCodes && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-3 animate-fade-up">
            {activeItems.map((item, idx) => {
              const isClaimed = doneQR.includes(item.code);
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => onVerify(item.code)}
                  className={`p-3.5 rounded-xl border text-start transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                    isClaimed
                      ? 'bg-[#F8FAFC] border-[#D5E6E3] text-[#64748B]'
                      : 'bg-[#E0F5F1]/45 border-[#0A8378]/25 hover:border-[#0A8378] text-[#0F2A27]'
                  }`}
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-1.5 text-xs text-[#45625E] tabular-nums">
                      <span className="font-mono font-bold text-[#0A8378]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono">{item.code}</span>
                    </div>
                    <div className="text-sm font-bold truncate">{item.title[lang]}</div>
                    <div className="text-[11px] text-[#64748B] truncate">
                      {lang === 'ar' ? item.title.en : item.title.ar}
                    </div>
                    <div className="text-xs font-bold pt-0.5">
                      {isClaimed ? (
                        <span className="text-[#15803D] inline-flex items-center gap-1">
                          <Check className="w-3.5 h-3.5" />
                          {UI_COPY.qr.claimed[lang]}
                        </span>
                      ) : (
                        <span className="font-mono text-[#0A8378]">
                          +{item.points} {UI_COPY.game.ptsLabel[lang]}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="shrink-0 hidden sm:block">
                    <BarcodeGraphic code={item.code} compact />
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
