import { useState } from 'react';
import { MessageSquare, X } from 'lucide-react';
import { GameMeta, Language, PlayerState, QrItem } from '../types';
import { getLevelInfo, UI_COPY } from '../data/content';
import { playSound } from '../utils/sound';

interface PlayBotProps {
  player: PlayerState;
  games: GameMeta[];
  qrItems: QrItem[];
  onQuickVerifyQr: (code: string) => void;
  onLaunchGame: (game: GameMeta) => void;
}

type Topic = 'tip' | 'qr' | 'level' | 'next';

export function PlayBot({
  player,
  games,
  qrItems,
  onQuickVerifyQr,
  onLaunchGame,
}: PlayBotProps) {
  const [open, setOpen] = useState(false);
  const [topic, setTopic] = useState<Topic>('tip');
  const lang: Language = player.lang;

  const level = getLevelInfo(player.pts);
  const activeQr = qrItems.filter((q) => q.active !== false);
  const nextQr = activeQr.find((q) => !player.doneQR.includes(q.code));
  const nextGame =
    games.find(
      (g) =>
        !(g.id in player.completedGames) &&
        (player.mode === 'branch' ? g.zoneId !== 'home' : g.zoneId === 'home')
    ) ||
    games.find((g) => !(g.id in player.completedGames)) ||
    games[0];

  const toggle = () => {
    playSound('click', player.sound);
    setOpen((v) => !v);
  };

  const renderReply = () => {
    switch (topic) {
      case 'tip':
        return (
          <p className="text-sm text-[#334155] leading-relaxed">
            {player.mode === 'branch'
              ? lang === 'ar'
                ? 'في وضع الفرع، اضغط على أي لعبة ليظهر لك باركود القسم، امسحه لفتح اللعبة والحصول على +15 أو +20 نقطة ثم انتقل للقسم التالي.'
                : 'In In-Store mode, tap any game to see its department barcode, scan it for +15 or +20 pts, play, then move to the next section.'
              : lang === 'ar'
              ? 'في وضع المنزل، اختر أي لعبة من القائمة تحت بعض وابدأ اللعب مباشرة لجمع النقاط.'
              : 'In Home mode, pick any game from the list below and start playing directly to earn points.'}
          </p>
        );
      case 'qr':
        return nextQr ? (
          <div className="space-y-2.5">
            <p className="text-sm text-[#334155] leading-relaxed">
              {lang === 'ar'
                ? `الباركود المتاح التالي في ${nextQr.title.ar} (${nextQr.aisle}):`
                : `Next unclaimed barcode is in ${nextQr.title.en} (${nextQr.aisle}):`}
            </p>
            <button
              type="button"
              onClick={() => onQuickVerifyQr(nextQr.code)}
              className="w-full py-2.5 px-3.5 rounded-xl bg-[#E0F5F1] hover:bg-[#C6ECE5] text-[#0A8378] font-mono text-sm font-bold flex items-center justify-between cursor-pointer"
            >
              <span>{nextQr.code}</span>
              <span>
                +{nextQr.points} {UI_COPY.game.ptsLabel[lang]}
              </span>
            </button>
          </div>
        ) : (
          <p className="text-sm text-[#15803D] font-medium">
            {lang === 'ar'
              ? 'ممتاز! تم مسح جميع الباركودات المفعّلة.'
              : 'Awesome! All active store barcodes have been scanned.'}
          </p>
        );
      case 'level':
        return (
          <p className="text-sm text-[#334155] leading-relaxed tabular-nums">
            {level.nextPoints !== null
              ? lang === 'ar'
                ? `مستواك الحالي: ${level.title.ar} (${player.pts} نقطة). يتبقى ${level.nextPoints - player.pts} نقطة للمستوى التالي.`
                : `Current tier: ${level.title.en} (${player.pts} pts). ${level.nextPoints - player.pts} more points to level up.`
              : lang === 'ar'
              ? `أنت في أعلى مستوى: ${level.title.ar} بمجموع ${player.pts} نقطة.`
              : `Top tier reached: ${level.title.en} with ${player.pts} pts.`}
          </p>
        );
      case 'next':
        return nextGame ? (
          <div className="space-y-2.5">
            <p className="text-sm text-[#334155] leading-relaxed">
              {lang === 'ar'
                ? `نقترح عليك تجربة: ${nextGame.titleAr} (${nextGame.maxPoints} نقطة).`
                : `Recommended next: ${nextGame.titleEn} (up to ${nextGame.maxPoints} pts).`}
            </p>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onLaunchGame(nextGame);
              }}
              className="w-full py-2.5 px-4 rounded-xl bg-[#0A8378] hover:bg-[#0F6A62] text-white text-sm font-semibold cursor-pointer"
            >
              {UI_COPY.game.play[lang]} · {lang === 'ar' ? nextGame.titleAr : nextGame.titleEn}
            </button>
          </div>
        ) : (
          <p className="text-sm text-[#45625E]">
            {lang === 'ar' ? 'لا توجد ألعاب مفعّلة حالياً.' : 'No active games available.'}
          </p>
        );
    }
  };

  return (
    <div
      className={`fixed bottom-5 z-40 flex flex-col gap-3 ${
        lang === 'ar' ? 'left-5 items-start' : 'right-5 items-end'
      }`}
    >
      {open && (
        <div className="w-[300px] sm:w-[330px] bg-white rounded-2xl border border-[#D5E6E3] shadow-[0_14px_38px_rgba(19,34,32,0.14)] overflow-hidden animate-pop">
          <div className="px-4 py-3 bg-[#0A8378] text-white flex items-center justify-between gap-2">
            <div>
              <div className="text-sm font-bold">{UI_COPY.bot.title[lang]}</div>
              <div className="text-[11px] text-white/80">{UI_COPY.bot.subtitle[lang]}</div>
            </div>
            <button
              type="button"
              onClick={toggle}
              aria-label={UI_COPY.bot.close[lang]}
              className="w-8 h-8 rounded-lg hover:bg-white/15 flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 space-y-4">
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'tip', label: lang === 'ar' ? 'كيف أبدأ؟' : 'How to play' },
                  { id: 'qr', label: lang === 'ar' ? 'الباركود' : 'Next QR' },
                  { id: 'level', label: lang === 'ar' ? 'مستواي' : 'My level' },
                  { id: 'next', label: lang === 'ar' ? 'اقترح لعبة' : 'Suggest game' },
                ] as const
              ).map((btn) => (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => {
                    playSound('click', player.sound);
                    setTopic(btn.id);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    topic === btn.id
                      ? 'bg-[#0A8378] text-white'
                      : 'bg-[#F1F5F9] text-[#334155] hover:bg-[#D5E6E3]'
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>

            <div className="pt-2 border-t border-[#F1F5F9] min-h-[72px]">{renderReply()}</div>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={toggle}
        className="h-12 px-5 rounded-full bg-[#0A8378] hover:bg-[#0F6A62] text-white text-sm font-bold shadow-[0_8px_24px_rgba(10,131,120,0.34)] inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        <MessageSquare className="w-4 h-4" />
        <span>{UI_COPY.bot.label}</span>
      </button>
    </div>
  );
}
