import {
  Building2,
  UserCheck,
  Gamepad2,
  LayoutTemplate,
  Presentation,
  Cpu,
  QrCode,
  Layers,
  ShieldCheck,
  ArrowDown,
} from 'lucide-react';
import { Language } from '../types';

interface OrgStructureProps {
  lang: Language;
  activeGamesCount: number;
  activeQrCount: number;
}

export function OrgStructure({
  lang,
  activeGamesCount,
  activeQrCount,
}: OrgStructureProps) {
  const teamTracks = [
    {
      id: 'games',
      icon: Gamepad2,
      bg: '#E0F5F1',
      border: 'rgba(42,111,104,0.22)',
      accent: '#0A8378',
      title: lang === 'ar' ? 'تصميم الألعاب والنقاط' : 'Game Design & Scoring',
      lead: 'Jaser',
      details:
        lang === 'ar'
          ? '13 لعبة، المستويات، الصوت، القواعد'
          : '13 games, levels, audio, and rules',
    },
    {
      id: 'content',
      icon: LayoutTemplate,
      bg: '#FEF4DA',
      border: 'rgba(180,83,9,0.22)',
      accent: '#B45309',
      title: lang === 'ar' ? 'المحتوى وتجربة المستخدم' : 'Content & UX',
      lead: 'Mariam',
      details:
        lang === 'ar'
          ? 'UX، الـ 18 قسم، اللغات، المربعات، PLAY Bot'
          : 'UX, 18 departments, languages, zones, PLAY Bot',
    },
    {
      id: 'research',
      icon: Presentation,
      bg: '#E6F2FE',
      border: 'rgba(51,78,125,0.22)',
      accent: '#334E7D',
      title: lang === 'ar' ? 'الأبحاث والعرض' : 'Research & Pitch',
      lead: 'Rewan',
      details:
        lang === 'ar'
          ? 'دراسة السوق، العرض، المقترحات والبيتش'
          : 'Market study, presentation, proposals & pitch',
    },
  ];

  const runtimePillars = [
    {
      id: 'qr',
      icon: QrCode,
      bg: '#E0F5F1',
      border: 'rgba(42,111,104,0.22)',
      accent: '#0A8378',
      title: lang === 'ar' ? 'مسار الفرع والـ QR' : 'In-Store & QR Flow',
      badge: `${activeQrCount} ${lang === 'ar' ? 'قسم' : 'depts'}`,
      bullets:
        lang === 'ar'
          ? [
              '18 قسم / محطات QR',
              'منع التكرار والتحقق',
              'وضع الأمان والهدوء',
            ]
          : [
              '18 departments / QR stations',
              'Duplicate prevention & verification',
              'Safe & calm audio mode',
            ],
    },
    {
      id: 'library',
      icon: Layers,
      bg: '#FEF4DA',
      border: 'rgba(180,83,9,0.22)',
      accent: '#B45309',
      title: lang === 'ar' ? 'مكتبة الألعاب (3 مربعات)' : 'Game Library (3 Zones)',
      badge: `${activeGamesCount} ${lang === 'ar' ? 'لعبة' : 'games'}`,
      bullets:
        lang === 'ar'
          ? ['استكشاف وQR', 'ذكاء وتسوق', 'ألعاب المنزل']
          : ['Explore & QR', 'Smart Shopping', 'Home Games'],
    },
    {
      id: 'support',
      icon: ShieldCheck,
      bg: '#E6F2FE',
      border: 'rgba(51,78,125,0.22)',
      accent: '#334E7D',
      title: lang === 'ar' ? 'الدعم والمراقبة' : 'Support & Monitoring',
      badge: lang === 'ar' ? 'متابعة فورية' : 'Live',
      bullets:
        lang === 'ar'
          ? [
              'PLAY Bot السياقي',
              'لوحة الإدارة وAudit Log',
              'النقاط والملخص النهائي',
            ]
          : [
              'Contextual PLAY Bot',
              'Admin dashboard & Audit Log',
              'Points & final summary',
            ],
    },
  ];

  return (
    <div className="bg-white rounded-2xl border border-[#D5E6E3] p-5 sm:p-8 space-y-2">
      <div className="text-center max-w-2xl mx-auto pb-5">
        <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F2A27]">
          {lang === 'ar'
            ? 'الهيكل التنظيمي والتشغيلي للتطبيق'
            : 'App Organizational & Runtime Structure'}
        </h2>
        <p className="text-sm text-[#45625E] mt-1">
          {lang === 'ar'
            ? 'توزيع الحوكمة التجارية وفريق العمل وطبقات التشغيل داخل PLAY STORE'
            : 'Governance, team responsibilities, and runtime architecture inside PLAY STORE'}
        </p>
      </div>

      <div className="max-w-4xl mx-auto flex flex-col items-center">
        {/* Level 1: Branch Governance / Fathalla */}
        <div className="w-full max-w-xl rounded-2xl border border-[#B45309]/25 bg-[#FEF4DA] p-5 text-center space-y-1.5 shadow-[0_4px_16px_rgba(19,34,32,0.04)]">
          <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white text-[#B45309] border border-[#B45309]/20 mb-1">
            <Building2 className="w-5 h-5" />
          </div>
          <h3 className="text-base sm:text-lg font-extrabold text-[#0F2A27]">
            {lang === 'ar'
              ? 'إدارة الفرع / الشراكة التجارية (فتح الله)'
              : 'Branch Management / Commercial Partnership (Fathalla)'}
          </h3>
          <p className="text-xs sm:text-sm text-[#78350F] font-medium">
            {lang === 'ar'
              ? 'اعتماد رموز QR، الأسعار، المكافآت، والحوكمة'
              : 'Approval of QR codes, pricing, rewards, and governance'}
          </p>
        </div>

        {/* Connector 1 -> 2 */}
        <div className="h-7 w-0.5 bg-[#CBD5E1]" aria-hidden="true" />

        {/* Level 2: Team Leader */}
        <div className="w-full max-w-xl rounded-2xl bg-[#0A8378] text-white p-5 text-center space-y-1.5 shadow-[0_8px_24px_rgba(42,111,104,0.22)]">
          <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/15 text-white mb-1">
            <UserCheck className="w-5 h-5" />
          </div>
          <h3 className="text-base sm:text-lg font-extrabold">
            {lang === 'ar'
              ? 'محمود جمال — قائد الفريق والتطوير التقني'
              : 'Mahmoud Gamal — Team Leader & Technical Development'}
          </h3>
          <p className="text-xs sm:text-sm text-white/85 font-medium" dir="auto">
            {lang === 'ar'
              ? 'Team Leader & Technical Development — © شركة Smartek / Mahmoud 2027 — بالتعاون مع شركة البنك الأهلي'
              : 'Team Leader & Technical Development — © Smartek / Mahmoud 2027 — In collaboration with National Bank'}
          </p>
        </div>

        {/* Branch Connector 2 -> 3 */}
        <div className="w-full flex flex-col items-center" aria-hidden="true">
          <div className="h-6 w-0.5 bg-[#CBD5E1]" />
          <div className="hidden md:block w-[66.6%] h-0.5 bg-[#CBD5E1]" />
          <div className="hidden md:grid grid-cols-3 w-full">
            <div className="flex justify-center">
              <div className="h-5 w-0.5 bg-[#CBD5E1]" />
            </div>
            <div className="flex justify-center">
              <div className="h-5 w-0.5 bg-[#CBD5E1]" />
            </div>
            <div className="flex justify-center">
              <div className="h-5 w-0.5 bg-[#CBD5E1]" />
            </div>
          </div>
        </div>

        {/* Level 3: 3 Team Tracks */}
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-4 mt-2 md:mt-0">
          {teamTracks.map((track) => {
            const Icon = track.icon;
            return (
              <div
                key={track.id}
                className="rounded-2xl p-5 border text-center space-y-2.5 flex flex-col items-center justify-between"
                style={{ backgroundColor: track.bg, borderColor: track.border }}
              >
                <div className="space-y-2 flex flex-col items-center">
                  <div
                    className="w-10 h-10 rounded-xl bg-white flex items-center justify-center border"
                    style={{ color: track.accent, borderColor: track.border }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="text-sm sm:text-base font-extrabold text-[#0F2A27]">
                    {track.title}
                  </h4>
                  <span
                    className="inline-block px-3 py-1 rounded-lg bg-white text-xs font-extrabold tracking-wide border"
                    style={{ color: track.accent, borderColor: track.border }}
                    dir="ltr"
                  >
                    {track.lead}
                  </span>
                </div>
                <p className="text-xs text-[#334155] leading-relaxed font-medium">
                  {track.details}
                </p>
              </div>
            );
          })}
        </div>

        {/* Merge Connector 3 -> 4 */}
        <div className="w-full flex flex-col items-center" aria-hidden="true">
          <div className="hidden md:grid grid-cols-3 w-full">
            <div className="flex justify-center">
              <div className="h-5 w-0.5 bg-[#CBD5E1]" />
            </div>
            <div className="flex justify-center">
              <div className="h-5 w-0.5 bg-[#CBD5E1]" />
            </div>
            <div className="flex justify-center">
              <div className="h-5 w-0.5 bg-[#CBD5E1]" />
            </div>
          </div>
          <div className="hidden md:block w-[66.6%] h-0.5 bg-[#CBD5E1]" />
          <div className="h-5 w-0.5 bg-[#CBD5E1]" />
          <ArrowDown className="w-4 h-4 text-[#64748B] -mt-1 mb-1" />
        </div>

        {/* Level 4: App Runtime Layer */}
        <div className="w-full max-w-2xl rounded-2xl bg-[#0F2A27] text-white px-6 py-4 text-center flex flex-col sm:flex-row items-center justify-center gap-2.5 shadow-[0_6px_20px_rgba(19,34,32,0.16)]">
          <Cpu className="w-5 h-5 text-[#7FD1C7] shrink-0" />
          <h3 className="text-base font-extrabold">
            {lang === 'ar'
              ? 'طبقة التشغيل داخل التطبيق (App Runtime)'
              : 'App Runtime Layer'}
          </h3>
        </div>

        {/* Branch Connector 4 -> 5 */}
        <div className="w-full flex flex-col items-center" aria-hidden="true">
          <div className="h-6 w-0.5 bg-[#CBD5E1]" />
          <div className="hidden md:block w-[66.6%] h-0.5 bg-[#CBD5E1]" />
          <div className="hidden md:grid grid-cols-3 w-full">
            <div className="flex justify-center">
              <div className="h-5 w-0.5 bg-[#CBD5E1]" />
            </div>
            <div className="flex justify-center">
              <div className="h-5 w-0.5 bg-[#CBD5E1]" />
            </div>
            <div className="flex justify-center">
              <div className="h-5 w-0.5 bg-[#CBD5E1]" />
            </div>
          </div>
        </div>

        {/* Level 5: 3 Runtime Pillars */}
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-4 mt-2 md:mt-0">
          {runtimePillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.id}
                className="rounded-2xl p-5 border space-y-3"
                style={{ backgroundColor: pillar.bg, borderColor: pillar.border }}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div
                      className="w-9 h-9 rounded-xl bg-white flex items-center justify-center border shrink-0"
                      style={{ color: pillar.accent, borderColor: pillar.border }}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <h4 className="text-sm font-extrabold text-[#0F2A27] leading-snug">
                      {pillar.title}
                    </h4>
                  </div>
                  <span
                    className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-white border shrink-0 tabular-nums"
                    style={{ color: pillar.accent, borderColor: pillar.border }}
                  >
                    {pillar.badge}
                  </span>
                </div>

                <ul className="space-y-1.5 text-xs sm:text-sm text-[#334155]">
                  {pillar.bullets.map((line) => (
                    <li key={line} className="flex items-start gap-2">
                      <span
                        className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: pillar.accent }}
                        aria-hidden="true"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
