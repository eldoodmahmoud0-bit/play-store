import { FormEvent, useEffect, useState } from 'react';
import { Music, Plus, Play, Square, Trash2, Upload, CheckCircle2 } from 'lucide-react';
import { AdminConfig, AudioTrack, GameId, Language } from '../types';
import { GAMES, resolveGameMeta } from '../data/content';
import { deleteAudioBlob, saveAudioBlob } from '../utils/audioStorage';
import { playBackgroundTrack, stopBackgroundMusic } from '../utils/musicPlayer';

interface MusicManagerProps {
  lang: Language;
  config: AdminConfig;
  onUpdateConfig: (next: AdminConfig) => void;
  onToast: (text: string, tone?: 'success' | 'info' | 'warning' | 'error') => void;
}

export function MusicManager({
  lang,
  config,
  onUpdateConfig,
  onToast,
}: MusicManagerProps) {
  const [title, setTitle] = useState('');
  const [sourceType, setSourceType] = useState<'upload' | 'url' | 'synth'>('upload');
  const [urlInput, setUrlInput] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const [synthPreset, setSynthPreset] = useState<'market-breeze' | 'playful-marimba'>(
    'playful-marimba'
  );
  const [gameId, setGameId] = useState<GameId | 'all'>('all');
  const [volume, setVolume] = useState(0.6);
  const [loop, setLoop] = useState(true);
  const [previewId, setPreviewId] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      stopBackgroundMusic();
    };
  }, []);

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const handleFilePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const looksLikeAudio =
      file.type.startsWith('audio/') ||
      /\.(mp3|wav|ogg|m4a|aac|flac|webm)$/i.test(file.name);

    if (!looksLikeAudio) {
      onToast(
        lang === 'ar'
          ? 'اختر ملف أغنية صالح (MP3 / M4A / WAV / OGG)'
          : 'Please select a valid audio file (MP3 / M4A / WAV / OGG)',
        'error'
      );
      e.target.value = '';
      return;
    }

    if (file.size > 50 * 1024 * 1024) {
      onToast(
        lang === 'ar'
          ? 'حجم الملف كبير جداً (الحد الأقصى 50 ميجابايت)'
          : 'File is too large (max 50 MB)',
        'warning'
      );
      e.target.value = '';
      return;
    }

    setSelectedFile(file);
    setSourceType('upload');
    if (!title.trim()) {
      setTitle(file.name.replace(/\.[^/.]+$/, ''));
    }
    onToast(
      lang === 'ar'
        ? `تم اختيار «${file.name}» — اضغط حفظ الأغنية لإضافتها`
        : `Selected "${file.name}" — tap Save Track to add it`,
      'success'
    );
    e.target.value = '';
  };

  const handleAddTrack = async (e: FormEvent) => {
    e.preventDefault();
    if (saving) return;

    const trackId = `trk-${Date.now().toString(36)}`;
    let finalSrc = '';
    let fallbackTitle = '';

    if (sourceType === 'upload') {
      if (!selectedFile) {
        onToast(
          lang === 'ar'
            ? 'اختر ملف الأغنية من جهازك أولاً'
            : 'Please pick an audio file from your device first',
          'error'
        );
        return;
      }
      setSaving(true);
      try {
        await saveAudioBlob(trackId, selectedFile);
        finalSrc = `idb:${trackId}`;
        fallbackTitle = selectedFile.name.replace(/\.[^/.]+$/, '');
      } catch {
        setSaving(false);
        onToast(
          lang === 'ar'
            ? 'تعذر حفظ الملف على الجهاز — حاول بملف أصغر'
            : 'Could not store the audio file locally',
          'error'
        );
        return;
      }
    } else if (sourceType === 'url') {
      finalSrc = urlInput.trim();
      if (!finalSrc) {
        onToast(
          lang === 'ar' ? 'أدخل رابط الأغنية المباشر أولاً' : 'Enter an audio URL first',
          'error'
        );
        return;
      }
      fallbackTitle = lang === 'ar' ? 'أغنية من رابط' : 'URL Track';
    } else {
      finalSrc = synthPreset;
      fallbackTitle =
        synthPreset === 'playful-marimba'
          ? lang === 'ar'
            ? 'نغمة حماسية للألعاب (مدمجة)'
            : 'Upbeat Marimba Loop'
          : lang === 'ar'
          ? 'نغمة التسوق الهادئة (مدمجة)'
          : 'Calm Market Breeze';
    }

    const newTrack: AudioTrack = {
      id: trackId,
      title: title.trim() || fallbackTitle,
      sourceType,
      src: finalSrc,
      gameId,
      volume,
      loop,
      enabled: true,
    };

    onUpdateConfig({
      ...config,
      tracks: [newTrack, ...(config.tracks ?? [])],
    });

    setTitle('');
    setUrlInput('');
    setSelectedFile(null);
    setSaving(false);
    onToast(
      lang === 'ar'
        ? `تم حفظ «${newTrack.title}» وستعمل عند تشغيل اللعبة`
        : `Saved "${newTrack.title}" — ready to play with your games`,
      'success'
    );
  };

  const handleTogglePreview = (track: AudioTrack) => {
    if (previewId === track.id) {
      stopBackgroundMusic();
      setPreviewId(null);
      return;
    }
    setPreviewId(track.id);
    playBackgroundTrack(track);
  };

  const handleToggleEnabled = (id: string) => {
    onUpdateConfig({
      ...config,
      tracks: (config.tracks ?? []).map((t) =>
        t.id === id ? { ...t, enabled: !t.enabled } : t
      ),
    });
  };

  const handleDelete = (track: AudioTrack) => {
    if (previewId === track.id) {
      stopBackgroundMusic();
      setPreviewId(null);
    }
    if (track.sourceType === 'upload' && track.src.startsWith('idb:')) {
      deleteAudioBlob(track.src.slice(4)).catch(() => {});
    }
    onUpdateConfig({
      ...config,
      tracks: (config.tracks ?? []).filter((t) => t.id !== track.id),
    });
    onToast(lang === 'ar' ? 'تم حذف الأغنية' : 'Track removed', 'info');
  };

  const getGameLabel = (gid: GameId | 'all') => {
    if (gid === 'all') {
      return lang === 'ar' ? 'جميع الألعاب' : 'All games';
    }
    const base = GAMES.find((g) => g.id === gid);
    if (!base) return gid;
    const resolved = resolveGameMeta(base, config);
    return lang === 'ar' ? resolved.titleAr : resolved.titleEn;
  };

  const tracks = config.tracks ?? [];

  return (
    <div className="space-y-6">
      {/* Auto-play toggle */}
      <div className="bg-white rounded-2xl border border-[#D5E6E3] p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-0.5">
          <h2 className="text-base font-bold text-[#0F2A27] inline-flex items-center gap-2">
            <Music className="w-4 h-4 text-[#0A8378]" />
            <span>
              {lang === 'ar'
                ? 'تشغيل الأغاني تلقائياً عند بدء اللعبة'
                : 'Auto-play music when a game starts'}
            </span>
          </h2>
          <p className="text-xs text-[#45625E]">
            {lang === 'ar'
              ? 'ارفع أي أغنية MP3 أو M4A أو WAV مباشرة من جهازك (حتى 50 ميجابايت) وتُحفظ داخل المتصفح.'
              : 'Upload full-size MP3, M4A, WAV, or OGG files (up to 50 MB) straight from your device.'}
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            onUpdateConfig({ ...config, autoPlayMusic: !config.autoPlayMusic })
          }
          className={`h-9 px-4 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
            config.autoPlayMusic
              ? 'bg-[#0A8378] text-white'
              : 'bg-[#D5E6E3] text-[#334155]'
          }`}
        >
          {config.autoPlayMusic
            ? lang === 'ar'
              ? 'مفعّل'
              : 'On'
            : lang === 'ar'
            ? 'متوقف'
            : 'Off'}
        </button>
      </div>

      {/* Add Track Form */}
      <form
        onSubmit={handleAddTrack}
        className="bg-white rounded-2xl border border-[#D5E6E3] p-5 sm:p-6 space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-base font-bold text-[#0F2A27] inline-flex items-center gap-2">
            <Upload className="w-4 h-4 text-[#0A8378]" />
            <span>{lang === 'ar' ? 'رفع أغنية من جهازك' : 'Upload a song from your device'}</span>
          </h3>

          <div className="inline-flex items-center gap-1 p-1 bg-[#F1F5F9] rounded-xl">
            {(
              [
                { id: 'upload', label: lang === 'ar' ? 'من الجهاز' : 'From Device' },
                { id: 'url', label: lang === 'ar' ? 'رابط' : 'URL' },
                { id: 'synth', label: lang === 'ar' ? 'نغمة جاهزة' : 'Built-in' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setSourceType(opt.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors whitespace-nowrap ${
                  sourceType === opt.id
                    ? 'bg-white text-[#0A8378] shadow-sm'
                    : 'text-[#45625E] hover:text-[#0F2A27]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Prominent Device File Picker */}
        {sourceType === 'upload' && (
          <label className="w-full p-6 rounded-2xl bg-[#E0F5F1]/50 border-2 border-dashed border-[#0A8378]/45 hover:border-[#0A8378] hover:bg-[#E0F5F1]/80 transition-colors cursor-pointer flex flex-col items-center justify-center text-center gap-2.5">
            {selectedFile ? (
              <>
                <CheckCircle2 className="w-8 h-8 text-[#15803D]" />
                <div className="text-sm font-bold text-[#0F2A27]">{selectedFile.name}</div>
                <div className="text-xs text-[#45625E] tabular-nums">
                  {formatFileSize(selectedFile.size)} ·{' '}
                  {lang === 'ar' ? 'اضغط لتغيير الملف' : 'Click to choose another file'}
                </div>
              </>
            ) : (
              <>
                <div className="w-12 h-12 rounded-2xl bg-[#0A8378] text-white flex items-center justify-center">
                  <Upload className="w-5 h-5" />
                </div>
                <div className="text-sm font-extrabold text-[#0F2A27]">
                  {lang === 'ar'
                    ? 'اضغط هنا لاختيار أغنية من جهازك أو موبايلك'
                    : 'Tap here to pick a song from your phone or computer'}
                </div>
                <div className="text-xs text-[#45625E]">
                  {lang === 'ar'
                    ? 'يدعم MP3 · M4A · WAV · OGG (حتى 50 ميجابايت)'
                    : 'Supports MP3 · M4A · WAV · OGG (up to 50 MB)'}
                </div>
              </>
            )}
            <input
              type="file"
              accept="audio/*,.mp3,.m4a,.wav,.ogg,.aac"
              onChange={handleFilePick}
              className="hidden"
            />
          </label>
        )}

        {sourceType === 'url' && (
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-[#334155]">
              {lang === 'ar' ? 'رابط الملف الصوتي المباشر' : 'Direct Audio URL'}
            </label>
            <input
              type="url"
              dir="ltr"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder="https://example.com/music.mp3"
              className="w-full h-11 px-3.5 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] text-sm font-mono focus:bg-white focus:border-[#0A8378]"
            />
          </div>
        )}

        {sourceType === 'synth' && (
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-[#334155]">
              {lang === 'ar' ? 'اختر نغمة مدمجة' : 'Choose built-in melody'}
            </label>
            <select
              value={synthPreset}
              onChange={(e) =>
                setSynthPreset(e.target.value as 'market-breeze' | 'playful-marimba')
              }
              className="w-full h-11 px-3.5 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] text-sm focus:bg-white focus:border-[#0A8378]"
            >
              <option value="market-breeze">
                {lang === 'ar' ? 'نغمة التسوق الهادئة' : 'Calm Market Breeze'}
              </option>
              <option value="playful-marimba">
                {lang === 'ar' ? 'نغمة حماسية للألعاب' : 'Upbeat Marimba Loop'}
              </option>
            </select>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-[#334155]">
              {lang === 'ar' ? 'اسم الأغنية' : 'Track Title'}
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={
                lang === 'ar' ? 'مثال: أغنية اللعب المفضلة' : 'e.g. Favorite Play Song'
              }
              className="w-full h-10 px-3 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] text-sm focus:bg-white focus:border-[#0A8378]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-[#334155]">
              {lang === 'ar' ? 'تعمل مع لعبة' : 'Play during'}
            </label>
            <select
              value={gameId}
              onChange={(e) => setGameId(e.target.value as GameId | 'all')}
              className="w-full h-10 px-3 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] text-sm focus:bg-white focus:border-[#0A8378]"
            >
              <option value="all">{lang === 'ar' ? 'جميع الألعاب' : 'All Games'}</option>
              {GAMES.map((g) => (
                <option key={g.id} value={g.id}>
                  {lang === 'ar' ? g.titleAr : g.titleEn}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Volume, Loop & Save */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-[#F1F5F9]">
          <div className="flex items-center gap-4 flex-wrap">
            <label className="flex items-center gap-2 text-xs font-semibold text-[#334155]">
              <span>
                {lang === 'ar' ? 'الصوت:' : 'Volume:'}{' '}
                <span className="font-mono tabular-nums">{Math.round(volume * 100)}%</span>
              </span>
              <input
                type="range"
                min={0.1}
                max={1}
                step={0.05}
                value={volume}
                onChange={(e) => setVolume(Number(e.target.value))}
                className="w-24 accent-[#0A8378]"
              />
            </label>

            <label className="flex items-center gap-2 text-xs font-semibold text-[#334155] cursor-pointer">
              <input
                type="checkbox"
                checked={loop}
                onChange={(e) => setLoop(e.target.checked)}
                className="w-4 h-4 accent-[#0A8378]"
              />
              <span>{lang === 'ar' ? 'تكرار تلقائي' : 'Loop'}</span>
            </label>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="h-11 px-6 rounded-xl bg-[#0A8378] hover:bg-[#0F6A62] disabled:opacity-50 text-white text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>
              {saving
                ? lang === 'ar'
                  ? 'جاري الحفظ...'
                  : 'Saving...'
                : lang === 'ar'
                ? 'حفظ الأغنية'
                : 'Save Track'}
            </span>
          </button>
        </div>
      </form>

      {/* Saved Tracks List */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-[#0F2A27] px-1">
          {lang === 'ar'
            ? `الأغاني المضافة (${tracks.length})`
            : `Added Tracks (${tracks.length})`}
        </h3>

        {tracks.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#D5E6E3] p-8 text-center text-sm text-[#45625E]">
            {lang === 'ar' ? 'لا توجد أغاني مضافة بعد.' : 'No audio tracks added yet.'}
          </div>
        ) : (
          tracks.map((track) => {
            const isPreviewing = previewId === track.id;
            const sourceLabel =
              track.sourceType === 'upload'
                ? lang === 'ar'
                  ? 'من الجهاز'
                  : 'Device file'
                : track.sourceType === 'url'
                ? lang === 'ar'
                  ? 'رابط'
                  : 'URL'
                : lang === 'ar'
                ? 'مدمجة'
                : 'Built-in';

            return (
              <div
                key={track.id}
                className={`bg-white rounded-2xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  track.enabled ? 'border-[#D5E6E3]' : 'border-[#D5E6E3] opacity-60'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <button
                    type="button"
                    onClick={() => handleTogglePreview(track)}
                    aria-label={isPreviewing ? 'Stop preview' : 'Preview track'}
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 cursor-pointer transition-colors ${
                      isPreviewing
                        ? 'bg-[#0A8378] text-white'
                        : 'bg-[#E0F5F1] text-[#0A8378] hover:bg-[#C6ECE5]'
                    }`}
                  >
                    {isPreviewing ? (
                      <Square className="w-4 h-4" />
                    ) : (
                      <Play className="w-4 h-4" />
                    )}
                  </button>
                  <div className="min-w-0 space-y-0.5">
                    <div className="font-bold text-sm text-[#0F2A27] truncate">
                      {track.title}
                    </div>
                    <div className="text-xs text-[#45625E] tabular-nums truncate">
                      {sourceLabel} · {getGameLabel(track.gameId)} ·{' '}
                      {Math.round(track.volume * 100)}%
                      {track.loop ? (lang === 'ar' ? ' · تكرار' : ' · Loop') : ''}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleToggleEnabled(track.id)}
                    className={`h-9 px-3.5 rounded-lg text-xs font-bold cursor-pointer ${
                      track.enabled
                        ? 'bg-[#E0F5F1] text-[#0A8378]'
                        : 'bg-[#F1F5F9] text-[#64748B]'
                    }`}
                  >
                    {track.enabled
                      ? lang === 'ar'
                        ? 'مفعّلة'
                        : 'Active'
                      : lang === 'ar'
                      ? 'موقوفة'
                      : 'Paused'}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(track)}
                    aria-label="Delete track"
                    className="p-2 rounded-lg bg-[#F1F5F9] hover:bg-[#FFF1F2] text-[#45625E] hover:text-[#BE123C] cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
