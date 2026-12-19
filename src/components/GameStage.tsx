import { useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCcw, Award, Music, VolumeX, MapPin, ScanBarcode } from 'lucide-react';
import { GameMeta, Language, PlayMode, QrItem } from '../types';
import { UI_COPY } from '../data/content';
import {
  DEPARTMENT_EXPLORER_QUESTIONS,
  FIND_PRODUCT_QUESTIONS,
  MATCH_CATEGORY_QUESTIONS,
  QUICK_QUIZ_QUESTIONS,
} from '../data/gamesData';
import { QuizGame } from './games/QuizGame';
import { SmartShopperGame } from './games/SmartShopperGame';
import { PriceDetectiveGame } from './games/PriceDetectiveGame';
import { ShelfOrganizerGame } from './games/ShelfOrganizerGame';
import { ExpiryChallengeGame } from './games/ExpiryChallengeGame';
import { GroceryMemoryGame } from './games/GroceryMemoryGame';
import { WordScrambleGame } from './games/WordScrambleGame';
import { TrueFalseGame } from './games/TrueFalseGame';
import { ShoppingPuzzleGame } from './games/ShoppingPuzzleGame';
import { ShoppingListGame } from './games/ShoppingListGame';
import { playSound } from '../utils/sound';

interface GameStageProps {
  game: GameMeta;
  nextGame: GameMeta | null;
  nextQrItem?: QrItem;
  mode: PlayMode;
  lang: Language;
  sound: boolean;
  trackTitle?: string | null;
  onToggleSound?: () => void;
  onClose: () => void;
  onGoNext: (next: GameMeta) => void;
  onAward: (game: GameMeta, points: number, summary: string) => void;
}

export function GameStage({
  game,
  nextGame,
  nextQrItem,
  mode,
  lang,
  sound,
  trackTitle,
  onToggleSound,
  onClose,
  onGoNext,
  onAward,
}: GameStageProps) {
  const [roundKey, setRoundKey] = useState(0);
  const [result, setResult] = useState<{ points: number; summary: string } | null>(null);

  const BackIcon = lang === 'ar' ? ArrowRight : ArrowLeft;
  const NextIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const handleComplete = (earnedPoints: number, summary: string) => {
    setResult({ points: earnedPoints, summary });
    playSound('win', sound);
    onAward(game, earnedPoints, summary);
  };

  const handleReplay = () => {
    playSound('click', sound);
    setResult(null);
    setRoundKey((k) => k + 1);
  };

  const renderGameBody = () => {
    switch (game.id) {
      case 'find-the-product':
        return (
          <QuizGame
            key={roundKey}
            questions={FIND_PRODUCT_QUESTIONS}
            maxPoints={game.maxPoints}
            lang={lang}
            sound={sound}
            onComplete={handleComplete}
          />
        );
      case 'department-explorer':
        return (
          <QuizGame
            key={roundKey}
            questions={DEPARTMENT_EXPLORER_QUESTIONS}
            maxPoints={game.maxPoints}
            lang={lang}
            sound={sound}
            onComplete={handleComplete}
          />
        );
      case 'match-the-category':
        return (
          <QuizGame
            key={roundKey}
            questions={MATCH_CATEGORY_QUESTIONS}
            maxPoints={game.maxPoints}
            lang={lang}
            sound={sound}
            onComplete={handleComplete}
          />
        );
      case 'quick-quiz':
        return (
          <QuizGame
            key={roundKey}
            questions={QUICK_QUIZ_QUESTIONS}
            maxPoints={game.maxPoints}
            lang={lang}
            sound={sound}
            onComplete={handleComplete}
          />
        );
      case 'smart-shopper':
        return (
          <SmartShopperGame
            key={roundKey}
            maxPoints={game.maxPoints}
            lang={lang}
            sound={sound}
            onComplete={handleComplete}
          />
        );
      case 'price-detective':
        return (
          <PriceDetectiveGame
            key={roundKey}
            maxPoints={game.maxPoints}
            lang={lang}
            sound={sound}
            onComplete={handleComplete}
          />
        );
      case 'shelf-organizer':
        return (
          <ShelfOrganizerGame
            key={roundKey}
            maxPoints={game.maxPoints}
            lang={lang}
            sound={sound}
            onComplete={handleComplete}
          />
        );
      case 'expiry-date-challenge':
        return (
          <ExpiryChallengeGame
            key={roundKey}
            maxPoints={game.maxPoints}
            lang={lang}
            sound={sound}
            onComplete={handleComplete}
          />
        );
      case 'grocery-memory':
        return (
          <GroceryMemoryGame
            key={roundKey}
            maxPoints={game.maxPoints}
            lang={lang}
            sound={sound}
            onComplete={handleComplete}
          />
        );
      case 'word-scramble':
        return (
          <WordScrambleGame
            key={roundKey}
            maxPoints={game.maxPoints}
            lang={lang}
            sound={sound}
            onComplete={handleComplete}
          />
        );
      case 'true-or-false':
        return (
          <TrueFalseGame
            key={roundKey}
            maxPoints={game.maxPoints}
            lang={lang}
            sound={sound}
            onComplete={handleComplete}
          />
        );
      case 'shopping-puzzle':
        return (
          <ShoppingPuzzleGame
            key={roundKey}
            maxPoints={game.maxPoints}
            lang={lang}
            sound={sound}
            onComplete={handleComplete}
          />
        );
      case 'build-your-shopping-list':
        return (
          <ShoppingListGame
            key={roundKey}
            maxPoints={game.maxPoints}
            lang={lang}
            sound={sound}
            onComplete={handleComplete}
          />
        );
    }
  };

  return (
    <section
      id="active-game-stage"
      className="bg-white rounded-2xl shadow-[0_12px_36px_rgba(19,34,32,0.08)] border border-[#D5E6E3] overflow-hidden animate-pop"
    >
      <div className="px-6 py-4 border-b border-[#D5E6E3] flex flex-wrap items-center justify-between gap-4 bg-[#FAFCFB]">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2 text-xs text-[#45625E]">
            <span>{game.titleEn}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {game.maxPoints} {UI_COPY.game.ptsLabel[lang]}
            </span>
          </div>
          <h2 className="text-xl font-bold text-[#0F2A27]">
            {lang === 'ar' ? game.titleAr : game.titleEn}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {trackTitle && onToggleSound && (
            <button
              type="button"
              onClick={onToggleSound}
              className={`px-3 py-2 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer max-w-[200px] ${
                sound
                  ? 'bg-[#E0F5F1] border-[#0A8378]/30 text-[#0A8378]'
                  : 'bg-white border-[#CBD5E1] text-[#45625E]'
              }`}
            >
              {sound ? (
                <Music className="w-3.5 h-3.5 shrink-0" />
              ) : (
                <VolumeX className="w-3.5 h-3.5 shrink-0" />
              )}
              <span className="truncate">
                {sound
                  ? trackTitle
                  : lang === 'ar'
                  ? 'تشغيل الأغنية'
                  : 'Play music'}
              </span>
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-white border border-[#CBD5E1] hover:border-[#0A8378] text-sm font-semibold text-[#0F2A27] inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <BackIcon className="w-4 h-4" />
            <span>{UI_COPY.game.backToHub[lang]}</span>
          </button>
        </div>
      </div>

      {mode === 'branch' && nextGame && nextQrItem && !result && (
        <div className="px-6 py-2.5 bg-[#E0F5F1]/75 border-b border-[#D5E6E3] flex flex-wrap items-center gap-2 text-xs text-[#1E4F4A]">
          <MapPin className="w-3.5 h-3.5 text-[#0A8378] shrink-0" />
          <span className="leading-relaxed">
            {lang === 'ar'
              ? `اللعبة القادمة: هتلاقي الباركود (${nextQrItem.code}) في قسم ${nextQrItem.title.ar} (${nextQrItem.clue.ar}) — قم بمسحه للانتقال إلى «${nextGame.titleAr}» في قسم جديد.`
              : `Next game: find barcode (${nextQrItem.code}) in ${nextQrItem.title.en} (${nextQrItem.clue.en}) — scan it to move to "${nextGame.titleEn}" in a new department.`}
          </span>
        </div>
      )}

      <div className="p-6 sm:p-8">
        {result ? (
          <div className="py-8 max-w-lg mx-auto text-center space-y-6 animate-pop">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-[#E0F5F1] text-[#0A8378] flex items-center justify-center">
              <Award className="w-7 h-7" strokeWidth={1.8} />
            </div>
            <div className="space-y-1.5">
              <p className="text-xs text-[#45625E] font-medium">
                {UI_COPY.game.scoreEarned[lang]}
              </p>
              <div className="text-4xl font-bold font-mono tabular-nums text-[#0A8378]">
                +{result.points}
              </div>
              <p className="text-sm text-[#45625E] pt-1">{result.summary}</p>
            </div>

            {mode === 'branch' && nextGame && nextQrItem && (
              <div className="rounded-2xl bg-[#E0F5F1] border border-[#0A8378]/25 p-4 text-start space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-bold text-[#0A8378]">
                  <ScanBarcode className="w-4 h-4 shrink-0" />
                  <span>
                    {lang === 'ar'
                      ? `الانتقال إلى قسم جديد · ${nextQrItem.title.ar}`
                      : `Next Department · ${nextQrItem.title.en}`}
                  </span>
                </div>
                <p className="text-sm text-[#0F2A27] leading-relaxed">
                  {lang === 'ar'
                    ? `هتلاقي الباركود (${nextQrItem.code}) في قسم ${nextQrItem.title.ar} (${nextQrItem.clue.ar}). قم بمسحه للانتقال إلى لعبة «${nextGame.titleAr}» والحصول على +${nextQrItem.points} نقطة.`
                    : `Find barcode (${nextQrItem.code}) in ${nextQrItem.title.en} (${nextQrItem.clue.en}). Scan it to move to "${nextGame.titleEn}" and earn +${nextQrItem.points} pts.`}
                </p>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              {nextGame && (
                <button
                  type="button"
                  onClick={() => onGoNext(nextGame)}
                  className="px-6 py-3 rounded-xl bg-[#0A8378] hover:bg-[#0F6A62] text-white text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>
                    {mode === 'branch' && nextQrItem
                      ? lang === 'ar'
                        ? `امسح باركود ${nextQrItem.title.ar} والعب ${nextGame.titleAr}`
                        : `Scan ${nextQrItem.title.en} & Play ${nextGame.titleEn}`
                      : `${UI_COPY.game.nextSection[lang]}: ${
                          lang === 'ar' ? nextGame.titleAr : nextGame.titleEn
                        }`}
                  </span>
                  <NextIcon className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={handleReplay}
                className="px-5 py-3 rounded-xl bg-[#E0F5F1] hover:bg-[#C6ECE5] text-[#0A8378] text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{UI_COPY.game.playAgain[lang]}</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-3 rounded-xl bg-white border border-[#CBD5E1] hover:bg-[#F8FAFC] text-[#334155] text-sm font-semibold cursor-pointer"
              >
                {UI_COPY.game.backToHub[lang]}
              </button>
            </div>
          </div>
        ) : (
          renderGameBody()
        )}
      </div>
    </section>
  );
}
