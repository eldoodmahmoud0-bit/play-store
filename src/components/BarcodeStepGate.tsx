import { FormEvent, useState } from 'react';
import { ArrowLeft, ArrowRight, ScanBarcode, CheckCircle2, MapPin } from 'lucide-react';
import { GameMeta, Language, QrItem } from '../types';
import { UI_COPY } from '../data/content';
import { BarcodeGraphic } from './BarcodeGraphic';
import { ImageWithFallback } from './ImageWithFallback';

interface BarcodeStepGateProps {
  game: GameMeta;
  stepNumber: number;
  totalSteps: number;
  qrItem: QrItem;
  alreadyScanned: boolean;
  lang: Language;
  onConfirmScan: (code: string) => boolean;
  onSkipToPlay: () => void;
  onBack: () => void;
}

export function BarcodeStepGate({
  game,
  stepNumber,
  totalSteps,
  qrItem,
  alreadyScanned,
  lang,
  onConfirmScan,
  onSkipToPlay,
  onBack,
}: BarcodeStepGateProps) {
  const [typedCode, setTypedCode] = useState('');
  const BackIcon = lang === 'ar' ? ArrowRight : ArrowLeft;
  const NextIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const handleManualVerify = (e: FormEvent) => {
    e.preventDefault();
    if (!typedCode.trim()) return;
    if (onConfirmScan(typedCode)) {
      onSkipToPlay();
    }
  };

  const handleInstantScan = () => {
    if (alreadyScanned) {
      onSkipToPlay();
      return;
    }
    const ok = onConfirmScan(qrItem.code);
    if (ok) {
      onSkipToPlay();
    }
  };

  return (
    <section
      id="active-game-stage"
      className="bg-white rounded-2xl border border-[#D5E6E3] shadow-[0_12px_36px_rgba(19,34,32,0.08)] overflow-hidden animate-pop"
    >
      {/* Header */}
      <div className="px-6 py-4 border-b border-[#D5E6E3] bg-[#E0F5F1]/60 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2 text-xs text-[#0A8378] font-semibold tabular-nums">
            <ScanBarcode className="w-4 h-4" />
            <span>
              {lang === 'ar'
                ? `الخطوة ${stepNumber} من ${totalSteps} · باركود القسم`
                : `Step ${stepNumber} of ${totalSteps} · Aisle Barcode`}
            </span>
          </div>
          <h2 className="text-xl font-bold text-[#0F2A27]">
            {lang === 'ar' ? game.titleAr : game.titleEn}
          </h2>
        </div>

        <button
          type="button"
          onClick={onBack}
          className="px-4 py-2 rounded-xl bg-white border border-[#CBD5E1] hover:border-[#0A8378] text-sm font-semibold text-[#0F2A27] inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
        >
          <BackIcon className="w-4 h-4" />
          <span>{UI_COPY.game.backToHub[lang]}</span>
        </button>
      </div>

      {/* Body Split */}
      <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        <div className="md:col-span-5 space-y-4">
          <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-[#E0F5F1]">
            <ImageWithFallback
              src={game.imagePath}
              alt={lang === 'ar' ? game.titleAr : game.titleEn}
              className="w-full h-full object-cover"
              fallbackBg="#E0F5F1"
            />
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-sm font-bold text-[#0F2A27]">
              <MapPin className="w-4 h-4 text-[#0A8378] shrink-0" />
              <span>
                {qrItem.title[lang]} · <span className="font-mono text-[#0A8378]">{qrItem.aisle}</span>
              </span>
            </div>
            <p className="text-sm text-[#45625E] leading-relaxed">{qrItem.clue[lang]}</p>
          </div>
        </div>

        <div className="md:col-span-7 space-y-6">
          <div className="space-y-2">
            <h3 className="text-xl font-extrabold text-[#0F2A27]">
              {alreadyScanned
                ? lang === 'ar'
                  ? 'تم مسح باركود هذا القسم مسبقاً'
                  : 'This department barcode is already unlocked'
                : lang === 'ar'
                ? `هتلاقي الباركود في قسم ${qrItem.title.ar}`
                : `Find the barcode in ${qrItem.title.en}`}
            </h3>
            <p className="text-sm text-[#45625E] leading-relaxed">
              {alreadyScanned
                ? lang === 'ar'
                  ? 'يمكنك بدء اللعبة مباشرة، وبعدها ستنتقل إلى لعبة أخرى في قسم جديد.'
                  : 'Jump right into the game, then move on to another game in a new department.'
                : lang === 'ar'
                ? `هتلاقي الباركود في قسم ${qrItem.title.ar} (${qrItem.clue.ar}). قم بمسحه لفتح لعبة «${game.titleAr}» والحصول على +${qrItem.points} نقطة، ثم الانتقال إلى لعبة أخرى في قسم جديد.`
                : `You will find this barcode in ${qrItem.title.en} (${qrItem.clue.en}). Scan it to unlock "${game.titleEn}" (+${qrItem.points} pts), then continue to another game in a new department.`}
            </p>
          </div>

          {/* Crisp SVG Barcode Display */}
          <div className="p-5 rounded-2xl bg-[#F4FAF9] border border-[#D5E6E3] flex flex-col items-center gap-3">
            <BarcodeGraphic code={qrItem.code} />
            {alreadyScanned && (
              <span className="text-xs font-bold text-[#15803D] inline-flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" />
                {UI_COPY.qr.claimed[lang]}
              </span>
            )}
          </div>

          {/* Manual Input */}
          {!alreadyScanned && (
            <form onSubmit={handleManualVerify} className="flex flex-col sm:flex-row gap-2.5">
              <input
                type="text"
                value={typedCode}
                onChange={(e) => setTypedCode(e.target.value)}
                placeholder={qrItem.code}
                dir="ltr"
                className="flex-1 h-11 px-4 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] text-sm font-mono uppercase text-[#0F2A27] focus:bg-white focus:border-[#0A8378]"
              />
              <button
                type="submit"
                className="h-11 px-5 rounded-xl bg-white border border-[#0A8378] text-[#0A8378] hover:bg-[#E0F5F1] text-sm font-bold transition-colors whitespace-nowrap cursor-pointer"
              >
                {UI_COPY.qr.verifyBtn[lang]}
              </button>
            </form>
          )}

          {/* One-tap Action */}
          <button
            type="button"
            onClick={handleInstantScan}
            className="w-full h-12 rounded-xl bg-[#0A8378] hover:bg-[#0F6A62] text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <ScanBarcode className="w-4 h-4" />
            <span>
              {alreadyScanned
                ? lang === 'ar'
                  ? `ابدأ لعبة ${game.titleAr}`
                  : `Start ${game.titleEn}`
                : lang === 'ar'
                ? `تأكيد مسح الباركود (+${qrItem.points}) وبدء اللعبة`
                : `Confirm Barcode (+${qrItem.points}) & Start Game`}
            </span>
            <NextIcon className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
