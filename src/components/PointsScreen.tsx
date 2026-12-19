import { Award, Check, Lock, QrCode, Gamepad2, ArrowLeft, ArrowRight } from 'lucide-react';
import { GameMeta, Language, PlayerState, QrItem } from '../types';
import {
  getLevelInfo,
  getLevelProgressPct,
  LEVELS,
  UI_COPY,
} from '../data/content';

interface PointsScreenProps {
  player: PlayerState;
  games: GameMeta[];
  qrItems: QrItem[];
  lang: Language;
  onGoToGames: () => void;
}

export function PointsScreen({
  player,
  games,
  qrItems,
  lang,
  onGoToGames,
}: PointsScreenProps) {
  const currentLevel = getLevelInfo(player.pts);
  const progressPct = getLevelProgressPct(player.pts);
  const activeQr = qrItems.filter((q) => q.active !== false);
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const gamePtsTotal = Object.values(player.completedGames).reduce<number>(
    (sum, v) => sum + (v ?? 0),
    0
  );
  const qrPtsTotal = player.doneQR.reduce((sum, code) => {
    const found = qrItems.find((q) => q.code === code);
    return sum + (found?.points ?? 15);
  }, 0);

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Main Points Summary Card */}
      <section className="bg-white rounded-2xl border border-[#D5E6E3] p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#E0F5F1] text-[#0A8378] flex items-center justify-center shrink-0">
              <Award className="w-7 h-7" strokeWidth={1.8} />
            </div>
            <div className="space-y-0.5">
              <p className="text-xs font-medium text-[#45625E]">
                {lang === 'ar' ? 'رصيدك الحالي من النقاط' : 'Your total points'}
              </p>
              <div className="flex items-baseline gap-2">
                <h1 className="text-4xl font-extrabold font-mono tabular-nums text-[#0A8378]">
                  {player.pts}
                </h1>
                <span className="text-sm font-semibold text-[#45625E]">
                  {UI_COPY.game.ptsLabel[lang]}
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onGoToGames}
            className="h-11 px-5 rounded-xl bg-[#0A8378] hover:bg-[#0F6A62] text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{lang === 'ar' ? 'اجمع نقاط أكثر' : 'Earn more points'}</span>
            <ArrowIcon className="w-4 h-4" />
          </button>
        </div>

        {/* Progress to next tier */}
        <div className="space-y-2 pt-2 border-t border-[#F1F5F9]">
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
            <span className="font-bold text-[#0F2A27]">
              {UI_COPY.hud.level[lang]}: {currentLevel.title[lang]}
            </span>
            <span className="text-xs text-[#45625E] tabular-nums">
              {currentLevel.nextPoints !== null
                ? lang === 'ar'
                  ? `متبقي ${currentLevel.nextPoints - player.pts} نقطة للمستوى التالي`
                  : `${currentLevel.nextPoints - player.pts} pts to next tier`
                : UI_COPY.hud.maxLevel[lang]}
            </span>
          </div>
          <div className="h-2.5 w-full bg-[#E0F5F1] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#0A8378] transition-transform duration-200"
              style={{
                transform: `scaleX(${progressPct / 100})`,
                transformOrigin: lang === 'ar' ? 'right' : 'left',
              }}
            />
          </div>
        </div>

        {/* Points Breakdown */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div className="p-4 rounded-xl bg-[#F4FAF9] border border-[#D5E6E3] flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Gamepad2 className="w-5 h-5 text-[#0A8378] shrink-0" />
              <div>
                <div className="text-sm font-bold text-[#0F2A27]">
                  {lang === 'ar' ? 'نقاط الألعاب' : 'From Games'}
                </div>
                <div className="text-xs text-[#45625E] tabular-nums">
                  {Object.keys(player.completedGames).length}/{games.length}{' '}
                  {UI_COPY.game.completed[lang]}
                </div>
              </div>
            </div>
            <span className="text-xl font-extrabold font-mono tabular-nums text-[#0F2A27]">
              {gamePtsTotal}
            </span>
          </div>

          <div className="p-4 rounded-xl bg-[#F4FAF9] border border-[#D5E6E3] flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <QrCode className="w-5 h-5 text-[#0A8378] shrink-0" />
              <div>
                <div className="text-sm font-bold text-[#0F2A27]">
                  {lang === 'ar' ? 'نقاط الباركود QR' : 'From Barcodes'}
                </div>
                <div className="text-xs text-[#45625E] tabular-nums">
                  {player.doneQR.length}/{activeQr.length}{' '}
                  {UI_COPY.qr.claimed[lang]}
                </div>
              </div>
            </div>
            <span className="text-xl font-extrabold font-mono tabular-nums text-[#0F2A27]">
              {qrPtsTotal}
            </span>
          </div>
        </div>
      </section>

      {/* 5-Tier Levels Roadmap */}
      <section className="bg-white rounded-2xl border border-[#D5E6E3] p-6 space-y-4">
        <h2 className="text-lg font-bold text-[#0F2A27]">
          {lang === 'ar' ? 'مستويات النقاط' : 'Points Tiers'}
        </h2>
        <div className="divide-y divide-[#F1F5F9]">
          {LEVELS.map((lvl) => {
            const unlocked = player.pts >= lvl.minPoints;
            const isCurrent = lvl.id === currentLevel.id;
            return (
              <div
                key={lvl.id}
                className={`py-3.5 flex items-center justify-between gap-4 ${
                  isCurrent ? 'text-[#0A8378]' : unlocked ? 'text-[#0F2A27]' : 'text-[#64748B]'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                      isCurrent
                        ? 'bg-[#0A8378] text-white'
                        : unlocked
                        ? 'bg-[#E0F5F1] text-[#0A8378]'
                        : 'bg-[#F1F5F9] text-[#94A3B8]'
                    }`}
                  >
                    {unlocked ? <Check className="w-4 h-4" /> : <Lock className="w-3.5 h-3.5" />}
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-bold truncate">
                      {lvl.title[lang]}
                      {isCurrent && (
                        <span className="text-xs font-medium ms-2 text-[#0A8378]">
                          · {lang === 'ar' ? 'مستواك الحالي' : 'Current'}
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-[#64748B]">{lvl.enLabel}</div>
                  </div>
                </div>
                <span className="text-sm font-mono font-bold tabular-nums shrink-0">
                  {lvl.minPoints}+ {UI_COPY.game.ptsLabel[lang]}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Activity Log */}
      <section className="bg-white rounded-2xl border border-[#D5E6E3] p-6 space-y-4">
        <h2 className="text-lg font-bold text-[#0F2A27]">
          {lang === 'ar' ? 'سجل النقاط المكتسبة' : 'Points History'}
        </h2>
        {player.activity.length === 0 ? (
          <div className="py-10 text-center space-y-3">
            <p className="text-sm text-[#45625E]">
              {lang === 'ar'
                ? 'لم تجمع نقاطاً بعد. ابدأ أي لعبة أو امسح باركود قسم لتربح نقاطك الأولى.'
                : 'No points earned yet. Play any game or scan an aisle barcode to get started.'}
            </p>
            <button
              type="button"
              onClick={onGoToGames}
              className="h-10 px-5 rounded-xl bg-[#E0F5F1] hover:bg-[#C6ECE5] text-[#0A8378] text-sm font-bold cursor-pointer"
            >
              {lang === 'ar' ? 'انتقل للألعاب' : 'Go to Games'}
            </button>
          </div>
        ) : (
          <div className="divide-y divide-[#F1F5F9]">
            {player.activity.map((entry) => (
              <div
                key={entry.id}
                className="py-3 flex items-center justify-between gap-4 text-sm"
              >
                <div className="flex items-center gap-3 min-w-0">
                  {entry.kind === 'qr' ? (
                    <QrCode className="w-4 h-4 text-[#0A8378] shrink-0" />
                  ) : (
                    <Gamepad2 className="w-4 h-4 text-[#3B5978] shrink-0" />
                  )}
                  <span className="text-[#0F2A27] font-medium truncate">
                    {entry.label[lang]}
                  </span>
                </div>
                <span className="font-mono font-bold text-[#15803D] tabular-nums shrink-0">
                  +{entry.points}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
