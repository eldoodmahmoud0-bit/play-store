import { FormEvent, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Store,
  Home,
  User,
  QrCode,
  Trophy,
  Bell,
} from 'lucide-react';
import { AdminConfig, Language, PlayMode } from '../types';
import {
  BRANCH_AISLE_IMG,
  HERO_IMAGE,
  HOME_LIVING_IMG,
  UI_COPY,
} from '../data/content';
import { ImageWithFallback } from './ImageWithFallback';
import { AppLogo } from './AppLogo';

interface EntryScreenProps {
  initialName: string;
  initialMode: PlayMode;
  initialNotif: boolean;
  lang: Language;
  adminConfig: AdminConfig;
  onStart: (name: string, mode: PlayMode, notif: boolean) => void;
}

export function EntryScreen({
  initialName,
  initialMode,
  initialNotif,
  lang,
  adminConfig,
  onStart,
}: EntryScreenProps) {
  const [name, setName] = useState(initialName);
  const [mode, setMode] = useState<PlayMode>(initialMode);
  const [notif, setNotif] = useState(initialNotif);

  const ProceedIcon = lang === 'ar' ? ArrowLeft : ArrowRight;
  const trimmedName = name.trim();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onStart(trimmedName || UI_COPY.auth.guestDefault[lang], mode, notif);
  };

  const quickHighlights = [
    {
      value: String(adminConfig.qrItems.filter((q) => q.active !== false).length),
      label: lang === 'ar' ? 'قسم باركود' : 'QR depts',
    },
    {
      value: '13',
      label: lang === 'ar' ? 'لعبة تفاعلية' : 'Mini-games',
    },
    {
      value: '200+',
      label: lang === 'ar' ? 'نقطة للمنافسة' : 'Points to earn',
    },
  ];

  const steps = [
    {
      num: '01',
      icon: User,
      bg: '#E0F5F1',
      accent: '#0A8378',
      title: lang === 'ar' ? 'سجّل اسمك واختر المكان' : 'Enter name & mode',
      desc:
        lang === 'ar'
          ? 'حدد هل تلعب داخل الفرع بالباركود أم من المنزل مباشرة.'
          : 'Choose whether you play in-store with barcodes or from home.',
    },
    {
      num: '02',
      icon: QrCode,
      bg: '#FEF4DA',
      accent: '#D97706',
      title: lang === 'ar' ? 'امسح باركود الأقسام' : 'Scan department QR',
      desc:
        lang === 'ar'
          ? 'التطبيق يرشدك لمكان الباركود في كل قسم لتفتح اللعبة التالية.'
          : 'Follow clear section clues to unlock each game step by step.',
    },
    {
      num: '03',
      icon: Trophy,
      bg: '#E6F2FE',
      accent: '#0284C7',
      title: lang === 'ar' ? 'اجمع النقاط وتصدّر' : 'Earn & level up',
      desc:
        lang === 'ar'
          ? 'تابع رصيدك لحظياً وارتقِ عبر 5 مستويات حتى لقب البطل.'
          : 'Track your live score across 5 tiers all the way to Champion.',
    },
  ];

  return (
    <div className="w-full space-y-6 animate-fade-up">
      {/* Showstopping 2-Column Split Registration Experience */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
        {/* Visual Hero Panel */}
        <aside className="lg:col-span-5 relative rounded-3xl overflow-hidden min-h-[290px] lg:min-h-[580px] bg-[#0A8378] shadow-[0_18px_44px_rgba(10,131,120,0.2)] flex flex-col justify-between">
          <ImageWithFallback
            src={HERO_IMAGE}
            alt={
              lang === 'ar'
                ? 'ممر سوبرماركت عصري مضيء بأرفف منظمة ومنتجات طازجة'
                : 'Bright modern supermarket aisle with organized shelves and fresh produce'
            }
            className="w-full h-full object-cover absolute inset-0"
            fallbackBg="#0A8378"
          />
          {/* Rich emerald-teal to warm-amber-edge scrim for calm high contrast */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#063631]/95 via-[#0A574F]/60 to-[#0B3F3A]/45" />

          {/* Top Brand Lockup */}
          <div className="relative p-6 sm:p-8 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3.5">
              <div className="p-1.5 rounded-2xl bg-white shadow-[0_8px_24px_rgba(0,0,0,0.16)]">
                <AppLogo
                  logoDataUrl={adminConfig.logoDataUrl}
                  appName={adminConfig.appName}
                  size="md"
                />
              </div>
              <div className="text-white">
                <div className="text-lg font-extrabold tracking-tight leading-none">
                  {adminConfig.appName}
                </div>
                <p className="text-[11px] font-semibold tracking-wider text-[#FDE68A] pt-1.5">
                  {UI_COPY.tagline}
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Welcome Headline & Quantitative Highlights */}
          <div className="relative p-6 sm:p-8 space-y-5 text-white">
            <div className="space-y-2.5">
              <h1 className="text-2xl sm:text-3xl lg:text-[2.15rem] font-extrabold leading-tight text-balance">
                {adminConfig.welcomeMessage[lang]}
              </h1>
              <p className="text-sm text-white/90 leading-relaxed max-w-md">
                {lang === 'ar'
                  ? 'رحلة تسوّق تفاعلية مبهجة تجمع بين المتعة، واكتشاف الأقسام، وجمع النقاط لكل أفراد الأسرة.'
                  : 'A joyful interactive shopping adventure combining fun challenges, aisle discovery, and live rewards for the whole family.'}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/20">
              {quickHighlights.map((item) => (
                <div key={item.label} className="space-y-0.5">
                  <div className="text-2xl font-extrabold font-mono tabular-nums text-[#FDE68A]">
                    {item.value}
                  </div>
                  <div className="text-[11px] font-medium text-white/85">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>

            <p className="text-[11px] text-white/75">{UI_COPY.reviewNotice[lang]}</p>
          </div>
        </aside>

        {/* Interactive Registration Card */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 bg-white rounded-3xl border border-[#D5E6E3] overflow-hidden shadow-[0_18px_48px_rgba(15,42,39,0.08)] flex flex-col justify-between"
        >
          {/* Cheerful Top Accent Ribbon */}
          <div className="h-2 w-full joy-ribbon" aria-hidden="true" />

          <div className="p-6 sm:p-8 lg:p-9 space-y-6 flex-1 flex flex-col justify-between">
            <div className="space-y-6">
              {/* Heading + Live Greeting */}
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2A27] text-balance">
                    {trimmedName
                      ? lang === 'ar'
                        ? `أهلاً بك يا ${trimmedName}`
                        : `Welcome, ${trimmedName}`
                      : UI_COPY.auth.heading[lang]}
                  </h2>
                  <p className="text-sm text-[#45625E]">
                    {trimmedName
                      ? lang === 'ar'
                        ? 'اختر مكان اللعب واضغط ابدأ لتدخل التحدي فوراً.'
                        : 'Pick where you are playing and tap start to jump right in.'
                      : UI_COPY.auth.sub[lang]}
                  </p>
                </div>
              </div>

              {/* Step 1: Name Input */}
              <div className="space-y-2">
                <label
                  htmlFor="entry-customer-name"
                  className="flex items-center gap-2 text-sm font-extrabold text-[#0F2A27]"
                >
                  <span className="w-6 h-6 rounded-lg bg-[#E0F5F1] text-[#0A8378] text-xs font-mono font-bold inline-flex items-center justify-center">
                    1
                  </span>
                  <span>{UI_COPY.auth.nameLabel[lang]}</span>
                </label>
                <div className="relative">
                  <User
                    className={`w-5 h-5 text-[#0A8378] absolute top-1/2 -translate-y-1/2 pointer-events-none ${
                      lang === 'ar' ? 'right-4' : 'left-4'
                    }`}
                  />
                  <input
                    id="entry-customer-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={UI_COPY.auth.namePlaceholder[lang]}
                    autoFocus
                    className={`w-full h-13 rounded-2xl border-2 border-[#D5E6E3] bg-[#F4FAF9] text-base font-semibold text-[#0F2A27] placeholder:text-[#6B8783] focus:bg-white focus:border-[#0A8378] transition-colors ${
                      lang === 'ar' ? 'pr-12 pl-4' : 'pl-12 pr-4'
                    }`}
                  />
                </div>
              </div>

              {/* Step 2: Mode Choice Cards */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm font-extrabold text-[#0F2A27]">
                  <span className="w-6 h-6 rounded-lg bg-[#FEF4DA] text-[#D97706] text-xs font-mono font-bold inline-flex items-center justify-center">
                    2
                  </span>
                  <span>{UI_COPY.auth.modeLabel[lang]}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* In-Store Option */}
                  <button
                    type="button"
                    onClick={() => setMode('branch')}
                    className={`group rounded-2xl overflow-hidden border-2 text-start transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer flex flex-col ${
                      mode === 'branch'
                        ? 'border-[#0A8378] bg-[#E0F5F1]/75 shadow-[0_10px_28px_rgba(10,131,120,0.16)]'
                        : 'border-[#D5E6E3] bg-white hover:border-[#0A8378]/60'
                    }`}
                  >
                    <div className="relative h-36 w-full overflow-hidden bg-[#E0F5F1]">
                      <ImageWithFallback
                        src={BRANCH_AISLE_IMG}
                        alt={UI_COPY.auth.branchOption[lang]}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        fallbackBg="#E0F5F1"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#063631]/45 via-transparent to-transparent" />
                      {mode === 'branch' && (
                        <span
                          className={`absolute top-3 w-8 h-8 rounded-full bg-[#0A8378] text-white flex items-center justify-center shadow-md animate-pop ${
                            lang === 'ar' ? 'left-3' : 'right-3'
                          }`}
                        >
                          <Check className="w-4 h-4" strokeWidth={2.5} />
                        </span>
                      )}
                    </div>
                    <div className="p-4 space-y-1 flex-1">
                      <div className="flex items-center gap-1.5 text-[#0A8378] text-xs font-bold">
                        <Store className="w-4 h-4 shrink-0" />
                        <span>
                          {lang === 'ar'
                            ? '7 ألعاب · باركود الأقسام'
                            : '7 games · Barcode steps'}
                        </span>
                      </div>
                      <div className="text-base font-extrabold text-[#0F2A27]">
                        {UI_COPY.auth.branchOption[lang]}
                      </div>
                      <p className="text-xs text-[#45625E] leading-relaxed">
                        {UI_COPY.auth.branchShortDesc[lang]}
                      </p>
                    </div>
                  </button>

                  {/* Home Option */}
                  <button
                    type="button"
                    onClick={() => setMode('home')}
                    className={`group rounded-2xl overflow-hidden border-2 text-start transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer flex flex-col ${
                      mode === 'home'
                        ? 'border-[#0284C7] bg-[#E6F2FE]/90 shadow-[0_10px_28px_rgba(2,132,199,0.16)]'
                        : 'border-[#D5E6E3] bg-white hover:border-[#0284C7]/60'
                    }`}
                  >
                    <div className="relative h-36 w-full overflow-hidden bg-[#E6F2FE]">
                      <ImageWithFallback
                        src={HOME_LIVING_IMG}
                        alt={UI_COPY.auth.homeOption[lang]}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        fallbackBg="#E6F2FE"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0C4A6E]/45 via-transparent to-transparent" />
                      {mode === 'home' && (
                        <span
                          className={`absolute top-3 w-8 h-8 rounded-full bg-[#0284C7] text-white flex items-center justify-center shadow-md animate-pop ${
                            lang === 'ar' ? 'left-3' : 'right-3'
                          }`}
                        >
                          <Check className="w-4 h-4" strokeWidth={2.5} />
                        </span>
                      )}
                    </div>
                    <div className="p-4 space-y-1 flex-1">
                      <div className="flex items-center gap-1.5 text-[#0284C7] text-xs font-bold">
                        <Home className="w-4 h-4 shrink-0" />
                        <span>
                          {lang === 'ar' ? '6 ألعاب · لعب مباشر' : '6 games · Instant play'}
                        </span>
                      </div>
                      <div className="text-base font-extrabold text-[#0F2A27]">
                        {UI_COPY.auth.homeOption[lang]}
                      </div>
                      <p className="text-xs text-[#45625E] leading-relaxed">
                        {UI_COPY.auth.homeShortDesc[lang]}
                      </p>
                    </div>
                  </button>
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="pt-5 border-t border-[#E6F2F0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <label className="flex items-center gap-2.5 text-sm font-medium text-[#33524E] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={notif}
                  onChange={(e) => setNotif(e.target.checked)}
                  className="w-4 h-4 accent-[#0A8378] rounded"
                />
                <Bell className="w-4 h-4 text-[#D97706] shrink-0" />
                <span>{UI_COPY.auth.notifLabel[lang]}</span>
              </label>

              <button
                type="submit"
                className="h-13 px-8 rounded-2xl bg-[#F59E0B] hover:bg-[#D97706] text-[#1C1917] text-base font-extrabold inline-flex items-center justify-center gap-2.5 shadow-[0_10px_24px_rgba(245,158,11,0.32)] transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>
                  {lang === 'ar' ? 'ابدأ المغامرة الآن' : 'Start Playing Now'}
                </span>
                <ProceedIcon className="w-5 h-5" />
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Clean 3-Step Journey Strip */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {steps.map((step) => {
          const Icon = step.icon;
          return (
            <div
              key={step.num}
              className="rounded-2xl bg-white border border-[#D5E6E3] p-5 flex items-start gap-4"
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                style={{ backgroundColor: step.bg, color: step.accent }}
              >
                <Icon className="w-5 h-5" />
              </div>
              <div className="space-y-1 min-w-0">
                <div className="text-xs font-mono font-bold" style={{ color: step.accent }}>
                  {step.num}
                </div>
                <h3 className="text-sm font-extrabold text-[#0F2A27]">{step.title}</h3>
                <p className="text-xs text-[#45625E] leading-relaxed">{step.desc}</p>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
