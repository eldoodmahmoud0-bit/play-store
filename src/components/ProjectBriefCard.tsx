import { useState } from 'react';
import {
  FileJson,
  Copy,
  Check,
  Download,
  ShieldCheck,
  Users,
  Trophy,
  CheckCircle2,
  Layers,
  QrCode,
  Rocket,
} from 'lucide-react';
import { Language } from '../types';

export const PROJECT_BRIEF_DATA = {
  project: 'PLAY STORE',
  slogan: 'SHOP • PLAY • LEARN • EARN',
  copyright:
    '© شركة Smartek / Mahmoud 2027 — بالتعاون مع شركة البنك الأهلي — جميع الحقوق محفوظة',
  review_status: 'تم مراجعة التطبيق من قبل مختصين في مجال البرمجة',
  summary:
    'تطبيق تفاعلي (فرع ومنزل) يضم 13 لعبة في 3 مربعات و18 قسمًا بـ QR مع مساعد سياقي وموسيقى هادئة ولوحة إدارة.',
  execution_steps: [
    'prepare_pwa_and_logo',
    'launch_4_game_prototype',
    'connect_18_departments_and_trusted_prices',
    'run_jury_demo_and_qa',
    'scale_ar_ai_and_multi_branch',
  ],
  governance: {
    admin: 'Store Governance & Audit Log',
    leader: 'Mahmoud',
    team: ['Rewan', 'Jaser', 'Mariam'],
  },
  departments_count: 18,
  games_count: 13,
  levels: [
    'Beginner',
    'Explorer',
    'Smart Shopper',
    'Super Shopper',
    'PLAY STORE Champion',
  ],
};

const STEP_LABELS: Record<string, { ar: string; en: string; done: boolean }> = {
  prepare_pwa_and_logo: {
    ar: 'تجهيز ملفات الـ PWA والشعار الرسمي للتطبيق',
    en: 'Prepare PWA manifest, icons, and official app logo',
    done: true,
  },
  launch_4_game_prototype: {
    ar: 'إطلاق النموذج الأولي وتوسيع الألعاب التفاعلية',
    en: 'Launch initial 4-game prototype and expand library',
    done: true,
  },
  connect_18_departments_and_trusted_prices: {
    ar: 'ربط الـ 18 قسماً بباركود QR والأسعار المعتمدة',
    en: 'Connect 18 departments with QR codes and trusted prices',
    done: true,
  },
  run_jury_demo_and_qa: {
    ar: 'تشغيل عرض التحكيم واختبارات الجودة والمراجعة',
    en: 'Run jury demo, QA testing, and specialist review',
    done: false,
  },
  scale_ar_ai_and_multi_branch: {
    ar: 'التوسع بالواقع المعزز والذكاء وتعدد الفروع',
    en: 'Scale AR, smart recommendations, and multi-branch rollout',
    done: false,
  },
};

interface ProjectBriefCardProps {
  lang: Language;
  onToast: (text: string, tone?: 'success' | 'info' | 'warning' | 'error') => void;
}

export function ProjectBriefCard({ lang, onToast }: ProjectBriefCardProps) {
  const [showRaw, setShowRaw] = useState(false);
  const [copied, setCopied] = useState(false);

  const jsonString = JSON.stringify(PROJECT_BRIEF_DATA, null, 2);

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(jsonString);
      setCopied(true);
      onToast(
        lang === 'ar' ? 'تم نسخ بيانات المشروع (JSON)' : 'Project JSON copied',
        'success'
      );
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      onToast(
        lang === 'ar' ? 'تعذّر النسخ التلقائي — اعرض الـ JSON وانسخه يدوياً' : 'Copy failed — open raw JSON view',
        'warning'
      );
      setShowRaw(true);
    }
  };

  const handleDownloadJson = () => {
    const blob = new Blob([jsonString], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'play-store-project-brief.json';
    a.click();
    URL.revokeObjectURL(url);
    onToast(
      lang === 'ar' ? 'تم تنزيل ملف المشروع JSON' : 'Project JSON downloaded',
      'success'
    );
  };

  return (
    <div className="space-y-5">
      {/* Main Brief Summary */}
      <div className="bg-white rounded-2xl border border-[#D5E6E3] overflow-hidden">
        <div className="h-1.5 w-full joy-ribbon" aria-hidden="true" />
        <div className="p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#0A8378] font-bold">
                <span>{PROJECT_BRIEF_DATA.project}</span>
                <span aria-hidden="true">·</span>
                <span className="tracking-wider" dir="ltr">
                  {PROJECT_BRIEF_DATA.slogan}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F2A27]">
                {lang === 'ar' ? 'بطاقة تعريف المشروع وخطة التنفيذ' : 'Project Brief & Execution Roadmap'}
              </h2>
              <p className="text-sm text-[#45625E] leading-relaxed">
                {PROJECT_BRIEF_DATA.summary}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleCopyJson}
                className="h-9 px-3.5 rounded-xl bg-[#E0F5F1] hover:bg-[#C6ECE5] text-[#0A8378] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? (lang === 'ar' ? 'تم النسخ' : 'Copied') : lang === 'ar' ? 'نسخ JSON' : 'Copy JSON'}</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadJson}
                className="h-9 px-3.5 rounded-xl bg-[#0A8378] hover:bg-[#0F6A62] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{lang === 'ar' ? 'تنزيل JSON' : 'Download JSON'}</span>
              </button>
            </div>
          </div>

          {/* Core Counters + Status */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-[#E6F2F0]">
            <div className="rounded-xl bg-[#E0F5F1] p-4 flex items-center gap-3">
              <QrCode className="w-5 h-5 text-[#0A8378] shrink-0" />
              <div>
                <div className="text-2xl font-extrabold font-mono tabular-nums text-[#0F2A27]">
                  {PROJECT_BRIEF_DATA.departments_count}
                </div>
                <div className="text-xs font-semibold text-[#0A8378]">
                  {lang === 'ar' ? 'قسم بباركود QR' : 'QR Departments'}
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-[#FEF4DA] p-4 flex items-center gap-3">
              <Layers className="w-5 h-5 text-[#D97706] shrink-0" />
              <div>
                <div className="text-2xl font-extrabold font-mono tabular-nums text-[#0F2A27]">
                  {PROJECT_BRIEF_DATA.games_count}
                </div>
                <div className="text-xs font-semibold text-[#B45309]">
                  {lang === 'ar' ? 'لعبة في 3 مربعات' : 'Games in 3 Zones'}
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-[#E6F2FE] p-4 flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-[#0284C7] shrink-0" />
              <div className="min-w-0">
                <div className="text-xs font-bold text-[#0369A1]">
                  {lang === 'ar' ? 'حالة المراجعة' : 'Review Status'}
                </div>
                <div className="text-xs text-[#0F2A27] font-semibold leading-snug">
                  {PROJECT_BRIEF_DATA.review_status}
                </div>
              </div>
            </div>
          </div>

          <div className="text-xs text-[#45625E] font-medium pt-1">
            {PROJECT_BRIEF_DATA.copyright}
          </div>
        </div>
      </div>

      {/* Execution Steps Roadmap */}
      <div className="bg-white rounded-2xl border border-[#D5E6E3] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-[#0F2A27]">
          <Rocket className="w-5 h-5 text-[#0A8378]" />
          <h3 className="text-base font-extrabold">
            {lang === 'ar' ? 'مراحل التنفيذ (Execution Steps)' : 'Execution Steps'}
          </h3>
        </div>

        <ol className="space-y-2.5">
          {PROJECT_BRIEF_DATA.execution_steps.map((stepKey, idx) => {
            const meta = STEP_LABELS[stepKey];
            const isDone = meta?.done ?? false;
            return (
              <li
                key={stepKey}
                className={`rounded-xl p-3.5 border flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                  isDone
                    ? 'bg-[#E0F5F1]/65 border-[#0A8378]/20'
                    : 'bg-[#F4FAF9] border-[#D5E6E3]'
                }`}
              >
                <div className="flex items-start gap-3 min-w-0">
                  <span
                    className={`w-7 h-7 rounded-lg text-xs font-mono font-bold flex items-center justify-center shrink-0 ${
                      isDone ? 'bg-[#0A8378] text-white' : 'bg-[#FEF4DA] text-[#B45309]'
                    }`}
                  >
                    {isDone ? <CheckCircle2 className="w-4 h-4" /> : String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-[#0F2A27]">
                      {meta ? meta[lang] : stepKey}
                    </div>
                    <div className="text-xs font-mono text-[#45625E] break-all" dir="ltr">
                      {stepKey}
                    </div>
                  </div>
                </div>
                <span
                  className={`text-xs font-bold shrink-0 self-start sm:self-center ${
                    isDone ? 'text-[#0A8378]' : 'text-[#B45309]'
                  }`}
                >
                  {isDone
                    ? lang === 'ar'
                      ? 'مكتمل'
                      : 'Completed'
                    : lang === 'ar'
                    ? 'قيد التخطيط / التنفيذ'
                    : 'Planned / Next'}
                </span>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Governance & Levels Split */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl border border-[#D5E6E3] p-5 space-y-3">
          <div className="flex items-center gap-2 text-[#0F2A27]">
            <Users className="w-5 h-5 text-[#0284C7]" />
            <h3 className="text-base font-extrabold">
              {lang === 'ar' ? 'الحوكمة والفريق (Governance)' : 'Governance & Team'}
            </h3>
          </div>
          <div className="space-y-2.5 text-sm">
            <div className="flex items-center justify-between gap-3 py-2 border-b border-[#E6F2F0]">
              <span className="text-[#45625E] font-medium">
                {lang === 'ar' ? 'الإدارة' : 'Admin'}
              </span>
              <span className="font-bold text-[#0F2A27] text-end" dir="ltr">
                {PROJECT_BRIEF_DATA.governance.admin}
              </span>
            </div>
            <div className="flex items-center justify-between gap-3 py-2 border-b border-[#E6F2F0]">
              <span className="text-[#45625E] font-medium">
                {lang === 'ar' ? 'قائد الفريق' : 'Leader'}
              </span>
              <span className="font-bold text-[#0A8378]" dir="ltr">
                {PROJECT_BRIEF_DATA.governance.leader}
              </span>
            </div>
            <div className="flex items-center justify-between gap-3 py-2">
              <span className="text-[#45625E] font-medium">
                {lang === 'ar' ? 'أعضاء الفريق' : 'Team'}
              </span>
              <span className="font-bold text-[#0F2A27]" dir="ltr">
                {PROJECT_BRIEF_DATA.governance.team.join(' · ')}
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#D5E6E3] p-5 space-y-3">
          <div className="flex items-center gap-2 text-[#0F2A27]">
            <Trophy className="w-5 h-5 text-[#D97706]" />
            <h3 className="text-base font-extrabold">
              {lang === 'ar' ? 'مسار المستويات (5 مستويات)' : 'Levels Ladder'}
            </h3>
          </div>
          <ol className="space-y-2">
            {PROJECT_BRIEF_DATA.levels.map((lvl, i) => (
              <li
                key={lvl}
                className="flex items-center justify-between gap-3 text-sm py-1.5 border-b border-[#E6F2F0] last:border-b-0"
              >
                <span className="text-xs font-mono font-bold text-[#D97706]">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="font-bold text-[#0F2A27] flex-1" dir="ltr">
                  {lvl}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Collapsible Raw JSON Viewer */}
      <div className="bg-white rounded-2xl border border-[#D5E6E3] p-5 space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-[#0F2A27]">
            <FileJson className="w-5 h-5 text-[#0A8378]" />
            <h3 className="text-sm font-extrabold">
              {lang === 'ar' ? 'البيانات الخام بصيغة JSON' : 'Raw JSON Specification'}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setShowRaw((v) => !v)}
            className="h-8 px-3 rounded-lg bg-[#F4FAF9] hover:bg-[#E0F5F1] text-xs font-bold text-[#0A8378] cursor-pointer"
          >
            {showRaw
              ? lang === 'ar'
                ? 'إخفاء JSON'
                : 'Hide JSON'
              : lang === 'ar'
              ? 'عرض JSON'
              : 'Show JSON'}
          </button>
        </div>

        {showRaw && (
          <pre
            dir="ltr"
            className="rounded-xl bg-[#0F2A27] text-[#E0F5F1] p-4 text-xs font-mono overflow-x-auto leading-relaxed"
          >
            {jsonString}
          </pre>
        )}
      </div>
    </div>
  );
}
