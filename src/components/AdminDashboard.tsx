import { FormEvent, useState } from 'react';
import {
  Users,
  Gamepad2,
  QrCode,
  Settings,
  BarChart3,
  Trash2,
  RotateCcw,
  Plus,
  Download,
  ArrowLeft,
  ArrowRight,
  Search,
  Upload,
  Image as ImageIcon,
  Music,
  Network,
  FileJson,
  Lock,
} from 'lucide-react';
import {
  AdminConfig,
  GameId,
  Language,
  PlayerRecord,
  QrItem,
} from '../types';
import {
  DEFAULT_ADMIN_CONFIG,
  GAMES,
  getLevelInfo,
  resolveGameMeta,
} from '../data/content';
import { BarcodeGraphic } from './BarcodeGraphic';
import { ImageWithFallback } from './ImageWithFallback';
import { AppLogo } from './AppLogo';
import { MusicManager } from './MusicManager';
import { OrgStructure } from './OrgStructure';
import { ProjectBriefCard } from './ProjectBriefCard';
import { DepartmentVisual } from './DepartmentVisual';

type AdminTab = 'overview' | 'players' | 'games' | 'barcodes' | 'music' | 'structure' | 'project' | 'settings';

interface AdminDashboardProps {
  lang: Language;
  config: AdminConfig;
  players: PlayerRecord[];
  onUpdateConfig: (next: AdminConfig) => void;
  onResetPlayer: (playerId: string) => void;
  onDeletePlayer: (playerId: string) => void;
  onBackToApp: () => void;
  onLock?: () => void;
  onToast: (text: string, tone?: 'success' | 'info' | 'warning' | 'error') => void;
}

export function AdminDashboard({
  lang,
  config,
  players,
  onUpdateConfig,
  onResetPlayer,
  onDeletePlayer,
  onBackToApp,
  onLock,
  onToast,
}: AdminDashboardProps) {
  const [tab, setTab] = useState<AdminTab>('overview');
  const [playerQuery, setPlayerQuery] = useState('');
  const [confirmResetDefaults, setConfirmResetDefaults] = useState(false);

  // Add new QR barcode form state
  const [newCode, setNewCode] = useState('');
  const [newAisle, setNewAisle] = useState('');
  const [newTitleAr, setNewTitleAr] = useState('');
  const [newTitleEn, setNewTitleEn] = useState('');
  const [newClueAr, setNewClueAr] = useState('');
  const [newPoints, setNewPoints] = useState(15);

  const BackIcon = lang === 'ar' ? ArrowRight : ArrowLeft;

  const totalPoints = players.reduce((s, p) => s + p.pts, 0);
  const totalScans = players.reduce((s, p) => s + p.doneQR.length, 0);
  const activeGamesCount = GAMES.filter((g) => resolveGameMeta(g, config).enabled).length;
  const activeQrCount = config.qrItems.filter((q) => q.active !== false).length;

  const filteredPlayers = players.filter((p) =>
    p.name.toLowerCase().includes(playerQuery.trim().toLowerCase())
  );

  const handleToggleGame = (gameId: GameId) => {
    const base = GAMES.find((g) => g.id === gameId);
    if (!base) return;
    const resolved = resolveGameMeta(base, config);
    onUpdateConfig({
      ...config,
      gameOverrides: {
        ...config.gameOverrides,
        [gameId]: {
          enabled: !resolved.enabled,
          titleAr: resolved.titleAr,
          titleEn: resolved.titleEn,
          maxPoints: resolved.maxPoints,
        },
      },
    });
  };

  const handleUpdateGameField = (
    gameId: GameId,
    patch: Partial<{ titleAr: string; maxPoints: number }>
  ) => {
    const base = GAMES.find((g) => g.id === gameId);
    if (!base) return;
    const resolved = resolveGameMeta(base, config);
    onUpdateConfig({
      ...config,
      gameOverrides: {
        ...config.gameOverrides,
        [gameId]: {
          enabled: resolved.enabled,
          titleAr: patch.titleAr ?? resolved.titleAr,
          titleEn: resolved.titleEn,
          maxPoints: patch.maxPoints ?? resolved.maxPoints,
        },
      },
    });
  };

  const handleToggleQrActive = (code: string) => {
    onUpdateConfig({
      ...config,
      qrItems: config.qrItems.map((q) =>
        q.code === code ? { ...q, active: q.active === false ? true : false } : q
      ),
    });
  };

  const handleDeleteQr = (code: string) => {
    onUpdateConfig({
      ...config,
      qrItems: config.qrItems.filter((q) => q.code !== code),
    });
    onToast(lang === 'ar' ? `تم حذف الباركود ${code}` : `Removed barcode ${code}`, 'info');
  };

  const handleAddQr = (e: FormEvent) => {
    e.preventDefault();
    const formatted = newCode.trim().toUpperCase();
    if (!formatted || !newTitleAr.trim()) {
      onToast(
        lang === 'ar' ? 'أدخل رمز الباركود واسم القسم' : 'Enter a barcode and section name',
        'error'
      );
      return;
    }
    if (config.qrItems.some((q) => q.code === formatted)) {
      onToast(
        lang === 'ar' ? 'هذا الرمز موجود بالفعل' : 'This barcode already exists',
        'warning'
      );
      return;
    }

    const item: QrItem = {
      code: formatted,
      aisle: newAisle.trim() || 'A-05',
      title: {
        ar: newTitleAr.trim(),
        en: newTitleEn.trim() || newTitleAr.trim(),
      },
      department: {
        ar: newTitleAr.trim(),
        en: newTitleEn.trim() || newTitleAr.trim(),
      },
      points: Math.max(5, Number(newPoints) || 15),
      clue: {
        ar: newClueAr.trim() || 'موجود داخل القسم المحدد',
        en: newClueAr.trim() || 'Located in the assigned aisle',
      },
      active: true,
    };

    onUpdateConfig({
      ...config,
      qrItems: [...config.qrItems, item],
    });
    setNewCode('');
    setNewAisle('');
    setNewTitleAr('');
    setNewTitleEn('');
    setNewClueAr('');
    setNewPoints(15);
    onToast(
      lang === 'ar' ? `تمت إضافة الباركود ${formatted}` : `Added barcode ${formatted}`,
      'success'
    );
  };

  const handleExportJson = () => {
    const payload = JSON.stringify({ config, players, exportedAt: new Date().toISOString() }, null, 2);
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'play-store-backup.json';
    a.click();
    URL.revokeObjectURL(url);
    onToast(lang === 'ar' ? 'تم تنزيل نسخة احتياطية من البيانات' : 'Backup downloaded', 'success');
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      onToast(
        lang === 'ar' ? 'اختر ملف صورة صالح (PNG / JPG / SVG)' : 'Please select a valid image file',
        'error'
      );
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      onToast(
        lang === 'ar' ? 'حجم الصورة كبير (الحد الأقصى 2 ميجابايت)' : 'Image is too large (max 2 MB)',
        'error'
      );
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUpdateConfig({ ...config, logoDataUrl: reader.result });
        onToast(
          lang === 'ar' ? 'تم تحديث لوجو التطبيق بنجاح' : 'App logo updated',
          'success'
        );
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const tabs: { id: AdminTab; label: string; icon: typeof BarChart3 }[] = [
    { id: 'overview', label: lang === 'ar' ? 'نظرة عامة' : 'Overview', icon: BarChart3 },
    { id: 'players', label: lang === 'ar' ? 'اللاعبين' : 'Players', icon: Users },
    { id: 'games', label: lang === 'ar' ? 'الألعاب' : 'Games', icon: Gamepad2 },
    { id: 'barcodes', label: lang === 'ar' ? 'الباركود QR' : 'Barcodes', icon: QrCode },
    { id: 'music', label: lang === 'ar' ? 'الأغاني' : 'Music', icon: Music },
    { id: 'structure', label: lang === 'ar' ? 'الهيكل التنظيمي' : 'Structure', icon: Network },
    { id: 'project', label: lang === 'ar' ? 'ملف المشروع' : 'Project Brief', icon: FileJson },
    { id: 'settings', label: lang === 'ar' ? 'الشعار والإعدادات' : 'Logo & Settings', icon: Settings },
  ];

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Header with live AppLogo */}
      <div className="bg-white rounded-2xl border border-[#D5E6E3] p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <AppLogo logoDataUrl={config.logoDataUrl} appName={config.appName} size="md" />
          <div className="space-y-0.5">
            <h1 className="text-2xl font-extrabold text-[#0F2A27]">
              {lang === 'ar' ? 'إدارة التطبيق' : 'App Management'}
            </h1>
            <p className="text-sm text-[#45625E]">
              {lang === 'ar'
                ? 'تحكم في الشعار، الألعاب، الباركودات، اللاعبين، وإعدادات المتجر.'
                : 'Manage app logo, games, store barcodes, player records, and settings.'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {onLock && (
            <button
              type="button"
              onClick={onLock}
              className="h-10 px-4 rounded-xl bg-white border border-[#D5E6E3] hover:border-[#BE123C] hover:text-[#BE123C] text-[#45625E] text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <Lock className="w-4 h-4" />
              <span>{lang === 'ar' ? 'قفل الإعدادات' : 'Lock'}</span>
            </button>
          )}
          <button
            type="button"
            onClick={onBackToApp}
            className="h-10 px-4 rounded-xl bg-[#E0F5F1] hover:bg-[#C6ECE5] text-[#0A8378] text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <BackIcon className="w-4 h-4" />
            <span>{lang === 'ar' ? 'العودة للتطبيق' : 'Back to App'}</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-white rounded-2xl border border-[#D5E6E3]">
        {tabs.map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`h-10 px-4 rounded-xl text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer ${
                active
                  ? 'bg-[#0A8378] text-white'
                  : 'text-[#45625E] hover:bg-[#F1F5F9] hover:text-[#0F2A27]'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* Overview Tab */}
      {tab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: lang === 'ar' ? 'إجمالي اللاعبين' : 'Total Players', value: players.length },
              { label: lang === 'ar' ? 'إجمالي النقاط' : 'Points Awarded', value: totalPoints },
              { label: lang === 'ar' ? 'مسح الباركود' : 'Barcode Scans', value: totalScans },
              {
                label: lang === 'ar' ? 'الألعاب المفعّلة' : 'Active Games',
                value: `${activeGamesCount}/${GAMES.length}`,
              },
            ].map((stat, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-[#D5E6E3] p-5 space-y-1.5"
              >
                <div className="text-xs text-[#45625E]">{stat.label}</div>
                <div className="text-3xl font-extrabold font-mono tabular-nums text-[#0F2A27]">
                  {stat.value}
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl border border-[#D5E6E3] p-6 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-base font-bold text-[#0F2A27]">
                {lang === 'ar' ? 'حالة النظام المحلية' : 'Store Data Backup'}
              </h2>
              <p className="text-sm text-[#45625E] tabular-nums">
                {lang === 'ar'
                  ? `عدد الباركودات المفعّلة: ${activeQrCount} · إلزام باركود الفرع: ${
                      config.requireBarcodeInBranch ? 'مفعّل' : 'متوقف'
                    }`
                  : `Active barcodes: ${activeQrCount} · Branch barcode gate: ${
                      config.requireBarcodeInBranch ? 'On' : 'Off'
                    }`}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setTab('settings')}
                className="h-10 px-4 rounded-xl bg-[#E0F5F1] hover:bg-[#C6ECE5] text-[#0A8378] text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                <ImageIcon className="w-4 h-4" />
                <span>{lang === 'ar' ? 'تغيير لوجو التطبيق' : 'Change App Logo'}</span>
              </button>
              <button
                type="button"
                onClick={handleExportJson}
                className="h-10 px-4 rounded-xl bg-[#0A8378] hover:bg-[#0F6A62] text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>{lang === 'ar' ? 'تصدير نسخة JSON' : 'Export JSON Backup'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Players Tab */}
      {tab === 'players' && (
        <div className="bg-white rounded-2xl border border-[#D5E6E3] p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-[#0F2A27]">
              {lang === 'ar' ? 'سجل اللاعبين' : 'Player Records'} ({players.length})
            </h2>
            <div className="relative w-full sm:w-64">
              <Search
                className={`w-4 h-4 text-[#64748B] absolute top-1/2 -translate-y-1/2 ${
                  lang === 'ar' ? 'right-3' : 'left-3'
                }`}
              />
              <input
                type="text"
                value={playerQuery}
                onChange={(e) => setPlayerQuery(e.target.value)}
                placeholder={lang === 'ar' ? 'ابحث باسم اللاعب...' : 'Search player name...'}
                className={`w-full h-10 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] text-sm focus:bg-white focus:border-[#0A8378] ${
                  lang === 'ar' ? 'pr-9 pl-3' : 'pl-9 pr-3'
                }`}
              />
            </div>
          </div>

          {filteredPlayers.length === 0 ? (
            <p className="py-10 text-center text-sm text-[#45625E]">
              {lang === 'ar' ? 'لا يوجد لاعبون مسجلون حالياً.' : 'No player records yet.'}
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-start">
                <thead className="border-b border-[#D5E6E3] text-xs text-[#45625E]">
                  <tr>
                    <th className="py-3 px-2 text-start font-semibold">
                      {lang === 'ar' ? 'الاسم' : 'Name'}
                    </th>
                    <th className="py-3 px-2 text-start font-semibold">
                      {lang === 'ar' ? 'الوضع' : 'Mode'}
                    </th>
                    <th className="py-3 px-2 text-start font-semibold">
                      {lang === 'ar' ? 'النقاط' : 'Points'}
                    </th>
                    <th className="py-3 px-2 text-start font-semibold">
                      {lang === 'ar' ? 'المستوى' : 'Level'}
                    </th>
                    <th className="py-3 px-2 text-start font-semibold">
                      {lang === 'ar' ? 'الباركود' : 'Barcodes'}
                    </th>
                    <th className="py-3 px-2 text-end font-semibold">
                      {lang === 'ar' ? 'إجراءات' : 'Actions'}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1F5F9]">
                  {filteredPlayers.map((p) => (
                    <tr key={p.id}>
                      <td className="py-3 px-2 font-bold text-[#0F2A27] whitespace-nowrap">
                        {p.name}
                      </td>
                      <td className="py-3 px-2 text-[#45625E] whitespace-nowrap">
                        {p.mode === 'branch'
                          ? lang === 'ar'
                            ? 'الفرع'
                            : 'In-Store'
                          : lang === 'ar'
                          ? 'المنزل'
                          : 'Home'}
                      </td>
                      <td className="py-3 px-2 font-mono font-bold tabular-nums text-[#0A8378]">
                        {p.pts}
                      </td>
                      <td className="py-3 px-2 text-[#334155] whitespace-nowrap">
                        {getLevelInfo(p.pts).title[lang]}
                      </td>
                      <td className="py-3 px-2 font-mono tabular-nums text-[#45625E]">
                        {p.doneQR.length}
                      </td>
                      <td className="py-3 px-2 text-end whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => onResetPlayer(p.id)}
                            title={lang === 'ar' ? 'تصفير النقاط' : 'Reset points'}
                            className="p-2 rounded-lg bg-[#F1F5F9] hover:bg-[#FEF3C7] text-[#45625E] hover:text-[#9A6324] cursor-pointer"
                          >
                            <RotateCcw className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeletePlayer(p.id)}
                            title={lang === 'ar' ? 'حذف اللاعب' : 'Remove player'}
                            className="p-2 rounded-lg bg-[#F1F5F9] hover:bg-[#FFF1F2] text-[#45625E] hover:text-[#BE123C] cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Games Management Tab */}
      {tab === 'games' && (
        <div className="space-y-3">
          {GAMES.map((base) => {
            const game = resolveGameMeta(base, config);
            return (
              <div
                key={game.id}
                className={`bg-white rounded-2xl border p-4 flex flex-col md:flex-row md:items-center gap-4 ${
                  game.enabled ? 'border-[#D5E6E3]' : 'border-[#D5E6E3] opacity-65'
                }`}
              >
                <div className="w-full md:w-28 h-24 md:h-20 rounded-xl overflow-hidden shrink-0 bg-[#F1F5F9]">
                  <ImageWithFallback
                    src={game.imagePath}
                    alt={game.titleAr}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1 grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                  <div className="sm:col-span-6 space-y-1">
                    <label className="block text-[11px] font-semibold text-[#64748B]">
                      {lang === 'ar' ? 'اسم اللعبة (عربي)' : 'Arabic Title'}
                    </label>
                    <input
                      type="text"
                      value={game.titleAr}
                      onChange={(e) =>
                        handleUpdateGameField(game.id, { titleAr: e.target.value })
                      }
                      className="w-full h-10 px-3 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] text-sm font-semibold text-[#0F2A27] focus:bg-white focus:border-[#0A8378]"
                    />
                  </div>
                  <div className="sm:col-span-3 space-y-1">
                    <label className="block text-[11px] font-semibold text-[#64748B]">
                      {lang === 'ar' ? 'أقصى نقاط' : 'Max Points'}
                    </label>
                    <input
                      type="number"
                      min={5}
                      max={200}
                      value={game.maxPoints}
                      onChange={(e) =>
                        handleUpdateGameField(game.id, {
                          maxPoints: Math.max(5, Number(e.target.value) || 10),
                        })
                      }
                      className="w-full h-10 px-3 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] text-sm font-mono font-bold tabular-nums text-[#0F2A27] focus:bg-white focus:border-[#0A8378]"
                    />
                  </div>
                  <div className="sm:col-span-3 flex md:justify-end pt-2 sm:pt-4">
                    <button
                      type="button"
                      onClick={() => handleToggleGame(game.id)}
                      className={`h-10 px-4 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                        game.enabled
                          ? 'bg-[#E0F5F1] text-[#0A8378] hover:bg-[#C6ECE5]'
                          : 'bg-[#F1F5F9] text-[#64748B] hover:bg-[#D5E6E3]'
                      }`}
                    >
                      {game.enabled
                        ? lang === 'ar'
                          ? 'مفعّلة'
                          : 'Enabled'
                        : lang === 'ar'
                        ? 'موقوفة'
                        : 'Disabled'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Barcodes Management Tab */}
      {tab === 'barcodes' && (
        <div className="space-y-6">
          <form
            onSubmit={handleAddQr}
            className="bg-white rounded-2xl border border-[#D5E6E3] p-5 sm:p-6 space-y-4"
          >
            <h2 className="text-base font-bold text-[#0F2A27] inline-flex items-center gap-2">
              <Plus className="w-4 h-4 text-[#0A8378]" />
              <span>{lang === 'ar' ? 'إضافة باركود QR جديد' : 'Add new QR barcode'}</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              <input
                type="text"
                value={newCode}
                onChange={(e) => setNewCode(e.target.value)}
                placeholder="QR-NEW-01"
                dir="ltr"
                className="h-10 px-3 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] text-sm font-mono uppercase focus:bg-white focus:border-[#0A8378]"
              />
              <input
                type="text"
                value={newAisle}
                onChange={(e) => setNewAisle(e.target.value)}
                placeholder={lang === 'ar' ? 'رقم القسم (مثال 19)' : 'Section no. (e.g. 19)'}
                className="h-10 px-3 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] text-sm focus:bg-white focus:border-[#0A8378]"
              />
              <input
                type="number"
                min={5}
                max={100}
                value={newPoints}
                onChange={(e) => setNewPoints(Number(e.target.value))}
                placeholder={lang === 'ar' ? 'النقاط' : 'Points'}
                className="h-10 px-3 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] text-sm font-mono tabular-nums focus:bg-white focus:border-[#0A8378]"
              />
              <input
                type="text"
                value={newTitleAr}
                onChange={(e) => setNewTitleAr(e.target.value)}
                placeholder={lang === 'ar' ? 'اسم القسم (عربي)' : 'Section name (Arabic)'}
                className="h-10 px-3 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] text-sm focus:bg-white focus:border-[#0A8378]"
              />
              <input
                type="text"
                value={newTitleEn}
                onChange={(e) => setNewTitleEn(e.target.value)}
                placeholder={lang === 'ar' ? 'اسم القسم (إنجليزي)' : 'Section name (English)'}
                className="h-10 px-3 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] text-sm focus:bg-white focus:border-[#0A8378]"
              />
              <input
                type="text"
                value={newClueAr}
                onChange={(e) => setNewClueAr(e.target.value)}
                placeholder={lang === 'ar' ? 'وصف المكان أو الدليل' : 'Location clue'}
                className="h-10 px-3 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] text-sm focus:bg-white focus:border-[#0A8378]"
              />
            </div>

            <button
              type="submit"
              className="h-10 px-5 rounded-xl bg-[#0A8378] hover:bg-[#0F6A62] text-white text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{lang === 'ar' ? 'حفظ الباركود' : 'Save Barcode'}</span>
            </button>
          </form>

          <div className="space-y-3">
            {config.qrItems.map((item) => {
              const isActive = item.active !== false;
              return (
                <div
                  key={item.code}
                  className={`bg-white rounded-2xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                    isActive ? 'border-[#D5E6E3]' : 'border-[#D5E6E3] opacity-60'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <DepartmentVisual
                      item={item}
                      alt={item.title[lang]}
                      className="w-16 h-12 rounded-xl shrink-0 border border-[#D5E6E3]"
                    />
                    <div className="hidden sm:block shrink-0">
                      <BarcodeGraphic code={item.code} compact />
                    </div>
                    <div className="space-y-1 min-w-0">
                      <div className="font-bold text-[#0F2A27] truncate">
                        {item.title[lang]}
                      </div>
                      <div className="text-xs text-[#45625E] tabular-nums truncate">
                        {item.code} · {item.aisle} · +{item.points} {lang === 'ar' ? 'نقطة' : 'pts'} ·{' '}
                        {item.clue[lang]}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleToggleQrActive(item.code)}
                      className={`h-9 px-3.5 rounded-lg text-xs font-bold cursor-pointer ${
                        isActive
                          ? 'bg-[#E0F5F1] text-[#0A8378]'
                          : 'bg-[#F1F5F9] text-[#64748B]'
                      }`}
                    >
                      {isActive
                        ? lang === 'ar'
                          ? 'مفعّل'
                          : 'Active'
                        : lang === 'ar'
                        ? 'موقوف'
                        : 'Inactive'}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteQr(item.code)}
                      aria-label="Delete barcode"
                      className="p-2 rounded-lg bg-[#F1F5F9] hover:bg-[#FFF1F2] text-[#45625E] hover:text-[#BE123C] cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Music Tab */}
      {tab === 'music' && (
        <MusicManager
          lang={lang}
          config={config}
          onUpdateConfig={onUpdateConfig}
          onToast={onToast}
        />
      )}

      {/* Settings & Logo Tab */}
      {tab === 'settings' && (
        <div className="bg-white rounded-2xl border border-[#D5E6E3] p-6 space-y-6">
          {/* App Logo Uploader */}
          <div className="p-5 rounded-2xl bg-[#F4FAF9] border border-[#D5E6E3] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="flex items-center gap-4">
              <AppLogo
                logoDataUrl={config.logoDataUrl}
                appName={config.appName}
                size="lg"
              />
              <div className="space-y-1">
                <h2 className="text-base font-bold text-[#0F2A27]">
                  {lang === 'ar' ? 'لوجو التطبيق' : 'Application Logo'}
                </h2>
                <p className="text-xs text-[#45625E] max-w-sm leading-relaxed">
                  {lang === 'ar'
                    ? 'ارفع شعارك الخاص (PNG أو JPG أو SVG — حتى 2 ميجابايت) ليظهر في الهيدر، صفحة البداية، والفوتر.'
                    : 'Upload your custom logo (PNG, JPG, or SVG up to 2 MB) to display across the header, entry screen, and footer.'}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <label className="h-10 px-4 rounded-xl bg-[#0A8378] hover:bg-[#0F6A62] text-white text-sm font-bold inline-flex items-center gap-2 cursor-pointer transition-colors whitespace-nowrap">
                <Upload className="w-4 h-4" />
                <span>{lang === 'ar' ? 'رفع لوجو جديد' : 'Upload Logo'}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleLogoUpload}
                  className="hidden"
                />
              </label>

              {config.logoDataUrl && (
                <button
                  type="button"
                  onClick={() => {
                    onUpdateConfig({ ...config, logoDataUrl: null });
                    onToast(
                      lang === 'ar'
                        ? 'تمت استعادة الشعار الافتراضي'
                        : 'Default logo restored',
                      'info'
                    );
                  }}
                  className="h-10 px-4 rounded-xl bg-white border border-[#CBD5E1] hover:border-[#BE123C] hover:text-[#BE123C] text-[#45625E] text-xs font-bold cursor-pointer whitespace-nowrap"
                >
                  {lang === 'ar' ? 'الشعار الافتراضي' : 'Use Default'}
                </button>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="block text-sm font-bold text-[#0F2A27]">
                {lang === 'ar' ? 'اسم التطبيق' : 'App / Store Name'}
              </label>
              <input
                type="text"
                value={config.appName}
                onChange={(e) => onUpdateConfig({ ...config, appName: e.target.value })}
                className="w-full max-w-md h-11 px-3.5 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] text-sm font-bold focus:bg-white focus:border-[#0A8378]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-bold text-[#0F2A27]">
                {lang === 'ar' ? 'رسالة الترحيب الرئيسية (عربي)' : 'Main Welcome Headline (Arabic)'}
              </label>
              <input
                type="text"
                value={config.welcomeMessage.ar}
                onChange={(e) =>
                  onUpdateConfig({
                    ...config,
                    welcomeMessage: { ...config.welcomeMessage, ar: e.target.value },
                  })
                }
                className="w-full h-11 px-3.5 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] text-sm focus:bg-white focus:border-[#0A8378]"
              />
            </div>

            <div className="flex items-center justify-between gap-4 pt-2 border-t border-[#F1F5F9]">
              <div className="space-y-0.5">
                <div className="text-sm font-bold text-[#0F2A27]">
                  {lang === 'ar'
                    ? 'إظهار خطوة الباركود قبل كل لعبة في الفرع'
                    : 'Require barcode step before In-Store games'}
                </div>
                <p className="text-xs text-[#45625E]">
                  {lang === 'ar'
                    ? 'عند التفعيل يظهر باركود القسم أولاً ثم يفتح التحدي وينقل اللاعب للقسم التالي.'
                    : 'Shows the aisle barcode graphic before starting each branch game.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onUpdateConfig({
                    ...config,
                    requireBarcodeInBranch: !config.requireBarcodeInBranch,
                  })
                }
                className={`h-9 px-4 rounded-xl text-xs font-bold shrink-0 cursor-pointer transition-colors ${
                  config.requireBarcodeInBranch
                    ? 'bg-[#0A8378] text-white'
                    : 'bg-[#D5E6E3] text-[#334155]'
                }`}
              >
                {config.requireBarcodeInBranch
                  ? lang === 'ar'
                    ? 'مفعّل'
                    : 'On'
                  : lang === 'ar'
                  ? 'متوقف'
                  : 'Off'}
              </button>
            </div>
          </div>

          <div className="pt-4 border-t border-[#F1F5F9] flex flex-wrap items-center justify-between gap-3">
            {confirmResetDefaults ? (
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-[#BE123C]">
                  {lang === 'ar' ? 'استعادة الإعدادات الافتراضية؟' : 'Restore default settings?'}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onUpdateConfig(DEFAULT_ADMIN_CONFIG);
                    setConfirmResetDefaults(false);
                    onToast(
                      lang === 'ar' ? 'تمت استعادة الإعدادات الافتراضية' : 'Defaults restored',
                      'info'
                    );
                  }}
                  className="h-9 px-3 rounded-lg bg-[#BE123C] text-white text-xs font-bold cursor-pointer"
                >
                  {lang === 'ar' ? 'تأكيد' : 'Confirm'}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmResetDefaults(false)}
                  className="h-9 px-3 rounded-lg bg-[#F1F5F9] text-[#334155] text-xs font-semibold cursor-pointer"
                >
                  {lang === 'ar' ? 'إلغاء' : 'Cancel'}
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmResetDefaults(true)}
                className="h-10 px-4 rounded-xl border border-[#CBD5E1] hover:border-[#BE123C] hover:text-[#BE123C] text-sm font-semibold text-[#45625E] cursor-pointer"
              >
                {lang === 'ar' ? 'استعادة الإعدادات الافتراضية' : 'Restore Defaults'}
              </button>
            )}
          </div>
        </div>
      )}

      {/* Organizational & Runtime Structure Tab */}
      {tab === 'structure' && (
        <OrgStructure
          lang={lang}
          activeGamesCount={activeGamesCount}
          activeQrCount={activeQrCount}
        />
      )}

      {/* Project Brief & Execution Roadmap Tab */}
      {tab === 'project' && (
        <ProjectBriefCard lang={lang} onToast={onToast} />
      )}
    </div>
  );
}
