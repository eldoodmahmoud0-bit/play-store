import { Check, ScanBarcode, ArrowLeft, ArrowRight, Play, MapPin } from 'lucide-react';
import { GameMeta, Language, PlayMode, QrItem } from '../types';
import { UI_COPY } from '../data/content';
import { ImageWithFallback } from './ImageWithFallback';

interface GamesListProps {
  mode: PlayMode;
  games: GameMeta[];
  qrItems: QrItem[];
  doneQR: string[];
  completedGames: Partial<Record<string, number>>;
  requireBarcode: boolean;
  lang: Language;
  onSelectGame: (game: GameMeta) => void;
}

export function GamesList({
  mode,
  games,
  qrItems,
  doneQR,
  completedGames,
  requireBarcode,
  lang,
  onSelectGame,
}: GamesListProps) {
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  // Next recommended game in sequence
  const nextIndex = games.findIndex((g) => !(g.id in completedGames));
  const nextGame = nextIndex >= 0 ? games[nextIndex] : null;
  const nextQr = nextGame?.linkedQrCode
    ? qrItems.find((q) => q.code === nextGame.linkedQrCode && q.active !== false)
    : undefined;

  return (
    <div className="space-y-6">
      {/* Guided Next Section Card */}
      {nextGame && (
        <div
          className="rounded-2xl p-5 sm:p-6 border flex flex-col sm:flex-row sm:items-center justify-between gap-5"
          style={{
            backgroundColor: mode === 'branch' ? '#E0F5F1' : '#E6F2FE',
            borderColor: mode === 'branch' ? 'rgba(42,111,104,0.28)' : 'rgba(59,89,120,0.22)',
          }}
        >
          <div className="flex items-center gap-4 min-w-0">
            <div className="w-20 h-16 sm:w-24 sm:h-20 rounded-xl overflow-hidden shrink-0 bg-white">
              <ImageWithFallback
                src={nextGame.imagePath}
                alt={lang === 'ar' ? nextGame.titleAr : nextGame.titleEn}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-1 min-w-0">
              <div className="text-xs font-bold text-[#0A8378] tabular-nums">
                {lang === 'ar'
                  ? `القسم التالي · خطوة ${nextIndex + 1} من ${games.length}`
                  : `Up next · Step ${nextIndex + 1} of ${games.length}`}
              </div>
              <h2 className="text-lg sm:text-xl font-extrabold text-[#0F2A27] truncate">
                {lang === 'ar' ? nextGame.titleAr : nextGame.titleEn}
              </h2>
              <p className="text-xs text-[#334155] leading-relaxed">
                {mode === 'branch' && nextQr
                  ? lang === 'ar'
                    ? `هتلاقي الباركود (${nextQr.code}) في قسم ${nextQr.title.ar} (${nextQr.clue.ar}) — قم بمسحه للانتقال إلى هذه اللعبة.`
                    : `Find barcode (${nextQr.code}) in ${nextQr.title.en} (${nextQr.clue.en}) — scan it to jump into this game.`
                  : nextGame.shortDesc[lang]}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onSelectGame(nextGame)}
            className="h-11 px-5 rounded-xl bg-[#0A8378] hover:bg-[#0F6A62] text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {mode === 'branch' && requireBarcode && nextQr && !doneQR.includes(nextQr.code) ? (
              <>
                <ScanBarcode className="w-4 h-4" />
                <span>{UI_COPY.game.scanAndPlay[lang]}</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4" />
                <span>{UI_COPY.game.play[lang]}</span>
              </>
            )}
            <ArrowIcon className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Clear Stacked Vertical List (تحت بعض بالاسم والصورة) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-base font-bold text-[#0F2A27]">
            {mode === 'branch'
              ? lang === 'ar'
                ? 'ألعاب الفرع بالترتيب (اختر أي قسم أو اتبع الباركود)'
                : 'In-Store Games in Order (Follow barcode steps or pick any)'
              : lang === 'ar'
              ? 'ألعاب المنزل (اختر أي لعبة للبدء فوراً)'
              : 'Home Games (Tap any game to start instantly)'}
          </h3>
          <span className="text-xs text-[#45625E] tabular-nums">
            {games.length} {lang === 'ar' ? 'ألعاب' : 'games'}
          </span>
        </div>

        <div className="flex flex-col gap-3">
          {games.map((game, idx) => {
            const best = completedGames[game.id];
            const isDone = best !== undefined;
            const qrItem =
              mode === 'branch' && game.linkedQrCode
                ? qrItems.find((q) => q.code === game.linkedQrCode && q.active !== false)
                : undefined;
            const qrScanned = qrItem ? doneQR.includes(qrItem.code) : true;
            const needsScan = mode === 'branch' && requireBarcode && qrItem && !qrScanned;

            return (
              <article
                key={game.id}
                className="bg-white rounded-2xl border border-[#D5E6E3] hover:border-[#0A8378]/60 p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center gap-4 transition-colors shadow-[0_2px_10px_rgba(19,34,32,0.03)]"
              >
                {/* Thumbnail Photo */}
                <div className="relative w-full sm:w-36 h-36 sm:h-24 rounded-xl overflow-hidden shrink-0 bg-[#F1F5F9]">
                  <ImageWithFallback
                    src={game.imagePath}
                    alt={lang === 'ar' ? game.titleAr : game.titleEn}
                    className="w-full h-full object-cover"
                    fallbackBg="#E0F5F1"
                  />
                  <span
                    className={`absolute top-2 w-7 h-7 rounded-lg bg-[#0F2A27]/80 text-white text-xs font-mono font-bold flex items-center justify-center ${
                      lang === 'ar' ? 'right-2' : 'left-2'
                    }`}
                  >
                    {idx + 1}
                  </span>
                </div>

                {/* Clear Name, Image Context & Description */}
                <div className="flex-1 min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#45625E] tabular-nums">
                    <span className="font-semibold text-[#0A8378]">
                      {game.maxPoints} {UI_COPY.game.ptsLabel[lang]}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {game.durationMin} {UI_COPY.game.minLabel[lang]}
                    </span>
                    {qrItem && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono text-[#334155]">
                          {qrItem.code} ({qrItem.aisle})
                        </span>
                      </>
                    )}
                    {isDone && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#15803D] font-bold inline-flex items-center gap-0.5">
                          <Check className="w-3.5 h-3.5" />
                          {UI_COPY.game.completed[lang]} (+{best})
                        </span>
                      </>
                    )}
                  </div>

                  <div className="flex flex-wrap items-baseline gap-2">
                    <h4 className="text-lg font-extrabold text-[#0F2A27]">
                      {lang === 'ar' ? game.titleAr : game.titleEn}
                    </h4>
                    <span className="text-xs font-medium text-[#64748B]">
                      {lang === 'ar' ? game.titleEn : game.titleAr}
                    </span>
                  </div>

                  <p className="text-sm text-[#45625E] leading-relaxed">{game.shortDesc[lang]}</p>
                  {qrItem && (
                    <p className="text-xs text-[#0A8378] font-medium flex items-center gap-1.5 pt-0.5">
                      <MapPin className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        {lang === 'ar'
                          ? `هتلاقي الباركود في قسم ${qrItem.title.ar}: ${qrItem.clue.ar} — امسحه للعب والانتقال للقسم التالي`
                          : `Find barcode in ${qrItem.title.en}: ${qrItem.clue.en} — scan to play & advance`}
                      </span>
                    </p>
                  )}
                </div>

                {/* Action Button */}
                <div className="sm:shrink-0">
                  <button
                    type="button"
                    onClick={() => onSelectGame(game)}
                    className={`w-full sm:w-auto h-11 px-5 rounded-xl text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer ${
                      needsScan
                        ? 'bg-[#0A8378] hover:bg-[#0F6A62] text-white'
                        : isDone
                        ? 'bg-[#E0F5F1] hover:bg-[#C6ECE5] text-[#0A8378]'
                        : 'bg-[#0A8378] hover:bg-[#0F6A62] text-white'
                    }`}
                  >
                    {needsScan ? (
                      <>
                        <ScanBarcode className="w-4 h-4" />
                        <span>{lang === 'ar' ? 'باركود والعب' : 'Barcode & Play'}</span>
                      </>
                    ) : isDone ? (
                      <span>{UI_COPY.game.playAgain[lang]}</span>
                    ) : (
                      <>
                        <Play className="w-4 h-4" />
                        <span>{UI_COPY.game.play[lang]}</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
