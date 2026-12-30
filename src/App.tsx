import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Volume2,
  VolumeX,
  RotateCcw,
  User,
  Globe,
  X,
  Settings2,
} from 'lucide-react';
import {
  AdminConfig,
  AppScreen,
  GameId,
  GameMeta,
  Language,
  PlayerRecord,
  PlayerState,
  PlayMode,
  ToastMessage,
} from './types';
import {
  DEFAULT_ADMIN_CONFIG,
  GAMES,
  getLevelInfo,
  getLevelProgressPct,
  resolveGameMeta,
  UI_COPY,
} from './data/content';
import { playSound } from './utils/sound';
import { playBackgroundTrack, stopBackgroundMusic } from './utils/musicPlayer';
import { EntryScreen } from './components/EntryScreen';
import { QrPanel } from './components/QrPanel';
import { GamesList } from './components/GamesList';
import { BarcodeStepGate } from './components/BarcodeStepGate';
import { GameStage } from './components/GameStage';
import { AdminDashboard } from './components/AdminDashboard';
import { PointsScreen } from './components/PointsScreen';
import { PlayBot } from './components/PlayBot';
import { AppLogo } from './components/AppLogo';
import { PWAInstallButton } from './components/PWAInstallButton';
import { MaintenanceScreen } from './components/MaintenanceScreen';
import { AdminPasswordGate } from './components/AdminPasswordGate';

// Set to false to reopen the full PLAY STORE application.
const MAINTENANCE_MODE = false;

const STATE_KEY = 'play_store_app_state_v2';
const SOUND_MIGRATION_KEY = 'play_store_sound_default_v3';
const ADMIN_KEY = 'play_store_admin_config_v5';
const PREV_ADMIN_KEYS = [
  'play_store_admin_config_v4',
  'play_store_admin_config_v3',
  'play_store_admin_config_v2',
];
const PLAYERS_KEY = 'play_store_players_v2';

const DEFAULT_STATE: PlayerState = {
  id: 'default-guest',
  name: '',
  mode: 'branch',
  pts: 0,
  doneQR: [],
  completedGames: {},
  lang: 'ar',
  sound: true,
  loggedIn: false,
  welcomeNotif: true,
  activity: [],
};

function mergeQrItems(items: AdminConfig['qrItems']): AdminConfig['qrItems'] {
  return items
    .filter(
      (item) =>
        item &&
        typeof item.code === 'string' &&
        item.title &&
        typeof item.title.ar === 'string' &&
        item.clue &&
        typeof item.clue.ar === 'string'
    )
    .map((item) => {
      const def = DEFAULT_ADMIN_CONFIG.qrItems.find(
        (d) => d.code.toUpperCase() === item.code.toUpperCase()
      );
      return def?.imagePath ? { ...item, imagePath: def.imagePath } : item;
    });
}

function loadState(): PlayerState {
  try {
    const raw = window.localStorage.getItem(STATE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PlayerState>;
    const migratedSound = window.localStorage.getItem(SOUND_MIGRATION_KEY) === '1';
    let nextSound = typeof parsed.sound === 'boolean' ? parsed.sound : true;
    if (!migratedSound) {
      nextSound = true;
      try {
        window.localStorage.setItem(SOUND_MIGRATION_KEY, '1');
      } catch {
        // ignore storage errors
      }
    }
    return {
      ...DEFAULT_STATE,
      ...parsed,
      sound: nextSound,
      doneQR: Array.isArray(parsed.doneQR) ? parsed.doneQR : [],
      completedGames:
        parsed.completedGames && typeof parsed.completedGames === 'object'
          ? parsed.completedGames
          : {},
      activity: Array.isArray(parsed.activity) ? parsed.activity.slice(0, 12) : [],
    };
  } catch {
    return DEFAULT_STATE;
  }
}

function loadAdminConfig(): AdminConfig {
  try {
    const raw = window.localStorage.getItem(ADMIN_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<AdminConfig>;
      return {
        ...DEFAULT_ADMIN_CONFIG,
        ...parsed,
        autoPlayMusic:
          typeof parsed.autoPlayMusic === 'boolean'
            ? parsed.autoPlayMusic
            : DEFAULT_ADMIN_CONFIG.autoPlayMusic,
        tracks: Array.isArray(parsed.tracks)
          ? parsed.tracks
          : DEFAULT_ADMIN_CONFIG.tracks,
        gameOverrides:
          parsed.gameOverrides && typeof parsed.gameOverrides === 'object'
            ? parsed.gameOverrides
            : {},
        qrItems:
          Array.isArray(parsed.qrItems) && parsed.qrItems.length > 0
            ? mergeQrItems(parsed.qrItems)
            : DEFAULT_ADMIN_CONFIG.qrItems,
      };
    }

    // One-time migration: preserve custom logo, appName, game overrides, qrItems,
    // and any custom tracks while activating the new Powerful Trap default track.
    for (const prevKey of PREV_ADMIN_KEYS) {
      const prevRaw = window.localStorage.getItem(prevKey);
      if (prevRaw) {
        const prev = JSON.parse(prevRaw) as Partial<AdminConfig>;
        const prevTracks = Array.isArray(prev.tracks) ? prev.tracks : [];
        const customTracks = prevTracks
          .filter((t) => t && t.id !== 'default-powerful-trap')
          .map((t) =>
            t.id === 'default-market-breeze' ? { ...t, enabled: false } : t
          );
        const defaultMainTrack = DEFAULT_ADMIN_CONFIG.tracks[0];
        return {
          ...DEFAULT_ADMIN_CONFIG,
          appName: prev.appName || DEFAULT_ADMIN_CONFIG.appName,
          logoDataUrl: prev.logoDataUrl ?? DEFAULT_ADMIN_CONFIG.logoDataUrl,
          welcomeMessage: prev.welcomeMessage || DEFAULT_ADMIN_CONFIG.welcomeMessage,
          requireBarcodeInBranch:
            typeof prev.requireBarcodeInBranch === 'boolean'
              ? prev.requireBarcodeInBranch
              : DEFAULT_ADMIN_CONFIG.requireBarcodeInBranch,
          autoPlayMusic: true,
          tracks: [defaultMainTrack, ...customTracks],
          gameOverrides:
            prev.gameOverrides && typeof prev.gameOverrides === 'object'
              ? prev.gameOverrides
              : {},
          qrItems:
            Array.isArray(prev.qrItems) && prev.qrItems.length > 0
              ? mergeQrItems(prev.qrItems)
              : DEFAULT_ADMIN_CONFIG.qrItems,
        };
      }
    }

    return DEFAULT_ADMIN_CONFIG;
  } catch {
    return DEFAULT_ADMIN_CONFIG;
  }
}

function loadPlayers(): PlayerRecord[] {
  try {
    const raw = window.localStorage.getItem(PLAYERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  if (MAINTENANCE_MODE) {
    return <MaintenanceScreen />;
  }
  return <PlayStoreFullApp />;
}

function PlayStoreFullApp() {
  const [player, setPlayer] = useState<PlayerState>(() => loadState());
  const [adminConfig, setAdminConfig] = useState<AdminConfig>(() => loadAdminConfig());
  const [players, setPlayers] = useState<PlayerRecord[]>(() => loadPlayers());

  // Always start on the clean Entry screen if user hasn't entered yet
  const [screen, setScreen] = useState<AppScreen>(() =>
    player.loggedIn ? 'play' : 'entry'
  );
  const [activeGameId, setActiveGameId] = useState<GameId | null>(null);
  const [barcodeGateForId, setBarcodeGateForId] = useState<GameId | null>(null);
  const [confirmingReset, setConfirmingReset] = useState(false);
  const [adminUnlocked, setAdminUnlocked] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const lang: Language = player.lang;

  useEffect(() => {
    if (screen !== 'admin' && adminUnlocked) {
      setAdminUnlocked(false);
    }
  }, [screen, adminUnlocked]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STATE_KEY, JSON.stringify(player));
    } catch {
      // ignore storage errors
    }
  }, [player]);

  useEffect(() => {
    try {
      window.localStorage.setItem(ADMIN_KEY, JSON.stringify(adminConfig));
    } catch {
      // ignore storage errors
    }
  }, [adminConfig]);

  useEffect(() => {
    try {
      window.localStorage.setItem(PLAYERS_KEY, JSON.stringify(players));
    } catch {
      // ignore storage errors
    }
  }, [players]);

  const syncPlayerRecord = useCallback((nextPlayer: PlayerState) => {
    if (!nextPlayer.loggedIn) return;
    setPlayers((prev) => {
      const record: PlayerRecord = {
        id: nextPlayer.id,
        name: nextPlayer.name || UI_COPY.auth.guestDefault[nextPlayer.lang],
        mode: nextPlayer.mode,
        pts: nextPlayer.pts,
        doneQR: nextPlayer.doneQR,
        completedGames: nextPlayer.completedGames,
        lastActive: Date.now(),
      };
      const exists = prev.some((p) => p.id === record.id);
      return exists ? prev.map((p) => (p.id === record.id ? record : p)) : [record, ...prev];
    });
  }, []);

  const pushToast = useCallback((text: string, tone: ToastMessage['tone'] = 'info') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-2), { id, text, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  }, []);

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Resolve all games with live admin overrides
  const allGames = useMemo(
    () => GAMES.map((g) => resolveGameMeta(g, adminConfig)).filter((g) => g.enabled),
    [adminConfig]
  );

  // Filtered games for current play mode
  const modeGames = useMemo(
    () =>
      player.mode === 'branch'
        ? allGames.filter((g) => g.zoneId !== 'home')
        : allGames.filter((g) => g.zoneId === 'home'),
    [allGames, player.mode]
  );

  const activeQrCodes = useMemo(
    () =>
      new Set(
        adminConfig.qrItems
          .filter((q) => q.active !== false)
          .map((q) => q.code.toUpperCase())
      ),
    [adminConfig.qrItems]
  );

  const awardPoints = useCallback(
    (
      delta: number,
      labelAr: string,
      labelEn: string,
      kind: 'qr' | 'game',
      gameId?: GameId,
      extraQr?: string
    ) => {
      setPlayer((prev) => {
        const beforeLevel = getLevelInfo(prev.pts).id;
        const nextPts = prev.pts + delta;
        const afterLevel = getLevelInfo(nextPts);
        if (afterLevel.id !== beforeLevel) {
          playSound('levelUp', prev.sound);
          pushToast(
            prev.lang === 'ar'
              ? `ترقّيت إلى مستوى جديد: ${afterLevel.title.ar}`
              : `Level up: ${afterLevel.title.en}`,
            'success'
          );
        }

        const nextDoneQR = extraQr ? [...prev.doneQR, extraQr] : prev.doneQR;
        const nextCompleted = gameId
          ? {
              ...prev.completedGames,
              [gameId]: Math.max(prev.completedGames[gameId] ?? 0, delta),
            }
          : prev.completedGames;

        const updated: PlayerState = {
          ...prev,
          pts: nextPts,
          doneQR: nextDoneQR,
          completedGames: nextCompleted,
          activity: [
            {
              id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
              timestamp: Date.now(),
              label: { ar: labelAr, en: labelEn },
              points: delta,
              kind,
            },
            ...prev.activity,
          ].slice(0, 8),
        };
        syncPlayerRecord(updated);
        return updated;
      });
    },
    [pushToast, syncPlayerRecord]
  );

  const handleStartFromEntry = (name: string, mode: PlayMode, notif: boolean) => {
    const cleanName = name.trim() || UI_COPY.auth.guestDefault[lang];
    const slug = cleanName.toLowerCase().replace(/\s+/g, '-');
    const existingRecord = players.find((p) => p.id === `p-${slug}`);

    const nextState: PlayerState = existingRecord
      ? {
          ...player,
          id: existingRecord.id,
          name: cleanName,
          mode,
          pts: existingRecord.pts,
          doneQR: existingRecord.doneQR,
          completedGames: existingRecord.completedGames,
          loggedIn: true,
          welcomeNotif: notif,
        }
      : {
          ...player,
          id: `p-${slug}-${Date.now().toString(36)}`,
          name: cleanName,
          mode,
          pts: 0,
          doneQR: [],
          completedGames: {},
          activity: [],
          loggedIn: true,
          welcomeNotif: notif,
        };

    setPlayer(nextState);
    syncPlayerRecord(nextState);
    setActiveGameId(null);
    setBarcodeGateForId(null);
    setScreen('play');
    playSound('login', player.sound);

    if (notif) {
      pushToast(
        lang === 'ar'
          ? `أهلاً ${cleanName} في ${adminConfig.appName}`
          : `Welcome to ${adminConfig.appName}, ${cleanName}`,
        'success'
      );
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleVerifyQr = useCallback(
    (rawCode: string): boolean => {
      const code = rawCode.trim().toUpperCase();
      if (!activeQrCodes.has(code)) {
        playSound('wrong', player.sound);
        pushToast(UI_COPY.qr.invalid[lang], 'error');
        return false;
      }
      if (player.doneQR.includes(code)) {
        playSound('wrong', player.sound);
        pushToast(UI_COPY.qr.duplicate[lang], 'warning');
        return false;
      }
      const qrItem = adminConfig.qrItems.find((q) => q.code.toUpperCase() === code);
      const pts = qrItem?.points ?? 15;
      playSound('qrSuccess', player.sound);
      awardPoints(
        pts,
        qrItem ? `مسح باركود ${qrItem.code} · ${qrItem.title.ar}` : `مسح ${code}`,
        qrItem ? `Scanned ${qrItem.code} · ${qrItem.title.en}` : `Scanned ${code}`,
        'qr',
        undefined,
        code
      );
      pushToast(
        lang === 'ar' ? `+${pts} نقطة من باركود ${code}` : `+${pts} pts from ${code}`,
        'success'
      );
      return true;
    },
    [activeQrCodes, adminConfig.qrItems, player.doneQR, player.sound, lang, awardPoints, pushToast]
  );

  const findTrackForGame = useCallback(
    (gameId: GameId) => {
      const enabled = (adminConfig.tracks ?? []).filter((t) => t.enabled);
      return (
        enabled.find((t) => t.gameId === gameId) ||
        enabled.find((t) => t.gameId === 'all') ||
        null
      );
    },
    [adminConfig.tracks]
  );

  const handleSelectGame = (game: GameMeta) => {
    playSound('click', player.sound);
    setScreen('play');

    // In Branch mode, show the Barcode step gate first if required & not yet scanned
    if (player.mode === 'branch' && adminConfig.requireBarcodeInBranch && game.linkedQrCode) {
      const qrObj = adminConfig.qrItems.find(
        (q) => q.code === game.linkedQrCode && q.active !== false
      );
      if (qrObj && !player.doneQR.includes(qrObj.code)) {
        setActiveGameId(null);
        setBarcodeGateForId(game.id);
        window.setTimeout(() => {
          document.getElementById('active-game-stage')?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          });
        }, 40);
        return;
      }
    }

    setBarcodeGateForId(null);
    setActiveGameId(game.id);
    if (adminConfig.autoPlayMusic && player.sound) {
      const track = findTrackForGame(game.id);
      if (track) playBackgroundTrack(track);
    }
    window.setTimeout(() => {
      document.getElementById('active-game-stage')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 40);
  };

  const handleGameAward = useCallback(
    (game: GameMeta, points: number) => {
      awardPoints(points, `لعبة ${game.titleAr}`, `Played ${game.titleEn}`, 'game', game.id);
    },
    [awardPoints]
  );

  const handleSwitchMode = (mode: PlayMode) => {
    playSound('click', player.sound);
    setActiveGameId(null);
    setBarcodeGateForId(null);
    setPlayer((prev) => {
      const updated = { ...prev, mode };
      syncPlayerRecord(updated);
      return updated;
    });
  };

  const handleResetConfirm = () => {
    playSound('click', player.sound);
    setPlayer((prev) => {
      const updated: PlayerState = {
        ...prev,
        pts: 0,
        doneQR: [],
        completedGames: {},
        activity: [],
      };
      syncPlayerRecord(updated);
      return updated;
    });
    setActiveGameId(null);
    setBarcodeGateForId(null);
    setConfirmingReset(false);
    pushToast(
      lang === 'ar' ? 'تم تصفير النقاط والباركودات' : 'Points and barcodes reset',
      'info'
    );
  };

  const handleAdminResetPlayer = (playerId: string) => {
    setPlayers((prev) =>
      prev.map((p) =>
        p.id === playerId ? { ...p, pts: 0, doneQR: [], completedGames: {} } : p
      )
    );
    if (player.id === playerId) {
      setPlayer((prev) => ({
        ...prev,
        pts: 0,
        doneQR: [],
        completedGames: {},
        activity: [],
      }));
    }
    pushToast(lang === 'ar' ? 'تم تصفير بيانات اللاعب' : 'Player progress reset', 'info');
  };

  const handleAdminDeletePlayer = (playerId: string) => {
    setPlayers((prev) => prev.filter((p) => p.id !== playerId));
    pushToast(lang === 'ar' ? 'تم حذف اللاعب من السجل' : 'Player removed', 'info');
  };

  const activeGame = activeGameId ? allGames.find((g) => g.id === activeGameId) ?? null : null;

  // Match the best enabled background track for the active game
  const activeTrack = useMemo(() => {
    if (!activeGame) return null;
    const enabled = (adminConfig.tracks ?? []).filter((t) => t.enabled);
    return (
      enabled.find((t) => t.gameId === activeGame.id) ||
      enabled.find((t) => t.gameId === 'all') ||
      null
    );
  }, [activeGame, adminConfig.tracks]);

  useEffect(() => {
    if (
      screen === 'play' &&
      activeGame &&
      activeTrack &&
      adminConfig.autoPlayMusic &&
      player.sound
    ) {
      playBackgroundTrack(activeTrack);
    } else if (screen !== 'admin') {
      stopBackgroundMusic();
    }
    return () => {
      if (screen !== 'admin') {
        stopBackgroundMusic();
      }
    };
  }, [screen, activeGame, activeTrack, adminConfig.autoPlayMusic, player.sound]);
  const barcodeGame = barcodeGateForId
    ? allGames.find((g) => g.id === barcodeGateForId) ?? null
    : null;
  const barcodeStepIdx = barcodeGame
    ? modeGames.findIndex((g) => g.id === barcodeGame.id)
    : -1;
  const barcodeQrItem = barcodeGame?.linkedQrCode
    ? adminConfig.qrItems.find((q) => q.code === barcodeGame.linkedQrCode)
    : undefined;

  // Next game after the currently active game
  const nextGameAfterActive = useMemo(() => {
    if (!activeGame) return null;
    const idx = modeGames.findIndex((g) => g.id === activeGame.id);
    if (idx < 0 || idx >= modeGames.length - 1) return null;
    return modeGames[idx + 1];
  }, [activeGame, modeGames]);

  const nextQrAfterActive = useMemo(() => {
    if (!nextGameAfterActive?.linkedQrCode) return undefined;
    return adminConfig.qrItems.find(
      (q) => q.code === nextGameAfterActive.linkedQrCode && q.active !== false
    );
  }, [nextGameAfterActive, adminConfig.qrItems]);

  const levelInfo = getLevelInfo(player.pts);
  const progressPct = getLevelProgressPct(player.pts);
  const completedInMode = modeGames.filter((g) => g.id in player.completedGames).length;

  return (
    <div className="min-h-screen flex flex-col bg-transparent text-[#0F2A27]">
      {/* Clean 3-Zone Top Bar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-[#D5E6E3]">
        <div className="h-1 w-full joy-ribbon" aria-hidden="true" />
        <div className="max-w-[1060px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
          <button
            type="button"
            onClick={() => setScreen(player.loggedIn ? 'play' : 'entry')}
            className="inline-flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-[#0A8378] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <AppLogo
              logoDataUrl={adminConfig.logoDataUrl}
              appName={adminConfig.appName || UI_COPY.brand}
              size="sm"
            />
            <span>{adminConfig.appName || UI_COPY.brand}</span>
          </button>

          <nav className="flex items-center gap-4 sm:gap-6 text-sm font-semibold text-[#45625E]">
            <button
              type="button"
              onClick={() => {
                setScreen('entry');
                setActiveGameId(null);
                setBarcodeGateForId(null);
              }}
              className={`hover:text-[#0F2A27] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                screen === 'entry' ? 'text-[#0A8378]' : ''
              }`}
            >
              {UI_COPY.nav.homeEntry[lang]}
            </button>
            <button
              type="button"
              onClick={() => {
                if (!player.loggedIn) {
                  setScreen('entry');
                } else {
                  setScreen('play');
                }
              }}
              className={`hover:text-[#0F2A27] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                screen === 'play' ? 'text-[#0A8378]' : ''
              }`}
            >
              {UI_COPY.nav.games[lang]}
            </button>
            <button
              type="button"
              onClick={() => {
                playSound('click', player.sound);
                setScreen('points');
              }}
              className={`hover:text-[#0F2A27] transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 cursor-pointer ${
                screen === 'points' ? 'text-[#0A8378]' : ''
              }`}
            >
              <span>{UI_COPY.nav.points[lang]}</span>
              <span className="font-mono text-xs tabular-nums text-[#0A8378]">
                ({player.pts})
              </span>
            </button>
            <button
              type="button"
              onClick={() => {
                playSound('click', player.sound);
                setScreen('admin');
              }}
              className={`hover:text-[#0F2A27] transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 cursor-pointer ${
                screen === 'admin' ? 'text-[#0A8378]' : ''
              }`}
            >
              <Settings2 className="w-3.5 h-3.5" />
              <span>{UI_COPY.nav.admin[lang]}</span>
            </button>
          </nav>

          <button
            type="button"
            onClick={() => {
              playSound('click', player.sound);
              setPlayer((prev) => ({ ...prev, lang: prev.lang === 'ar' ? 'en' : 'ar' }));
            }}
            className="h-9 px-3 rounded-lg bg-[#E0F5F1] hover:bg-[#C6ECE5] text-[#0A8378] text-xs font-bold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? 'EN' : 'عربي'}</span>
          </button>
        </div>
      </header>

      {/* Non-blocking Toast Banner */}
      {toasts.length > 0 && (
        <div
          className={`fixed top-20 z-50 flex flex-col gap-2 w-[min(360px,calc(100vw-32px))] ${
            lang === 'ar' ? 'left-4' : 'right-4'
          }`}
          role="status"
          aria-live="polite"
        >
          {toasts.map((t) => {
            const toneClasses =
              t.tone === 'success'
                ? 'bg-[#ECFDF5] border-[#15803D]/30 text-[#14532D]'
                : t.tone === 'error'
                ? 'bg-[#FFF1F2] border-[#BE123C]/30 text-[#881337]'
                : t.tone === 'warning'
                ? 'bg-[#FFFBEB] border-[#B45309]/30 text-[#78350F]'
                : 'bg-white border-[#CBD5E1] text-[#0F2A27]';
            return (
              <div
                key={t.id}
                className={`px-4 py-3 rounded-xl border shadow-[0_8px_24px_rgba(19,34,32,0.08)] flex items-center justify-between gap-3 text-sm font-semibold animate-fade-up ${toneClasses}`}
              >
                <span>{t.text}</span>
                <button
                  type="button"
                  onClick={() => dismissToast(t.id)}
                  className="opacity-70 hover:opacity-100 shrink-0 cursor-pointer"
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 max-w-[1060px] w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {screen === 'entry' && (
          <EntryScreen
            initialName={player.name}
            initialMode={player.mode}
            initialNotif={player.welcomeNotif}
            lang={lang}
            adminConfig={adminConfig}
            onStart={handleStartFromEntry}
          />
        )}

        {screen === 'points' && (
          <PointsScreen
            player={player}
            games={allGames}
            qrItems={adminConfig.qrItems}
            lang={lang}
            onGoToGames={() => setScreen(player.loggedIn ? 'play' : 'entry')}
          />
        )}

        {screen === 'admin' && !adminUnlocked && (
          <AdminPasswordGate
            lang={lang}
            sound={player.sound}
            onUnlock={() => setAdminUnlocked(true)}
            onBack={() => setScreen(player.loggedIn ? 'play' : 'entry')}
            onToast={pushToast}
          />
        )}

        {screen === 'admin' && adminUnlocked && (
          <AdminDashboard
            lang={lang}
            config={adminConfig}
            players={players}
            onUpdateConfig={setAdminConfig}
            onResetPlayer={handleAdminResetPlayer}
            onDeletePlayer={handleAdminDeletePlayer}
            onBackToApp={() => {
              setAdminUnlocked(false);
              setScreen(player.loggedIn ? 'play' : 'entry');
            }}
            onLock={() => {
              setAdminUnlocked(false);
              pushToast(
                lang === 'ar' ? 'تم قفل الإعدادات بنجاح' : 'Settings locked',
                'info'
              );
            }}
            onToast={pushToast}
          />
        )}

        {screen === 'play' && (
          <div className="space-y-6 animate-fade-up">
            {/* Compact Player HUD */}
            <section className="bg-white rounded-2xl border border-[#D5E6E3] p-5 sm:p-6 space-y-5">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs text-[#45625E]">
                    <User className="w-3.5 h-3.5 text-[#0A8378]" />
                    <span>
                      {UI_COPY.hud.player[lang]} ·{' '}
                      {player.mode === 'branch'
                        ? UI_COPY.hud.branchShort[lang]
                        : UI_COPY.hud.homeShort[lang]}
                    </span>
                  </div>
                  <h1 className="text-2xl font-extrabold text-[#0F2A27] truncate">
                    {player.name || UI_COPY.auth.guestDefault[lang]}
                  </h1>
                </div>

                {/* Mode Switcher */}
                <div className="inline-flex items-center p-1 bg-[#F1F5F9] rounded-xl self-start md:self-center">
                  <button
                    type="button"
                    onClick={() => handleSwitchMode('branch')}
                    className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                      player.mode === 'branch'
                        ? 'bg-white text-[#0A8378] shadow-sm'
                        : 'text-[#45625E] hover:text-[#0F2A27]'
                    }`}
                  >
                    {UI_COPY.hud.branchShort[lang]}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSwitchMode('home')}
                    className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                      player.mode === 'home'
                        ? 'bg-white text-[#0A8378] shadow-sm'
                        : 'text-[#45625E] hover:text-[#0F2A27]'
                    }`}
                  >
                    {UI_COPY.hud.homeShort[lang]}
                  </button>
                </div>
              </div>

              {/* 4-Metric Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-[#F1F5F9]">
                <div>
                  <div className="text-xs text-[#45625E]">{UI_COPY.hud.points[lang]}</div>
                  <div className="text-2xl font-extrabold font-mono tabular-nums text-[#0A8378]">
                    {player.pts}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[#45625E]">{UI_COPY.hud.level[lang]}</div>
                  <div className="text-base font-bold text-[#0F2A27] pt-1 truncate">
                    {levelInfo.title[lang]}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[#45625E]">{UI_COPY.hud.gamesDone[lang]}</div>
                  <div className="text-2xl font-extrabold font-mono tabular-nums text-[#0F2A27]">
                    {completedInMode}/{modeGames.length}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[#45625E]">{UI_COPY.hud.qrDone[lang]}</div>
                  <div className="text-2xl font-extrabold font-mono tabular-nums text-[#0F2A27]">
                    {player.doneQR.length}/{activeQrCodes.size}
                  </div>
                </div>
              </div>

              {/* Level Progress Bar + Utility Buttons */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex-1 max-w-md space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] text-[#45625E] tabular-nums">
                    <span>{levelInfo.title[lang]}</span>
                    <span>
                      {levelInfo.nextPoints !== null
                        ? `${player.pts} / ${levelInfo.nextPoints}`
                        : UI_COPY.hud.maxLevel[lang]}
                    </span>
                  </div>
                  <div className="h-2 w-full bg-[#E0F5F1] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#0A8378] transition-transform duration-200"
                      style={{
                        transform: `scaleX(${progressPct / 100})`,
                        transformOrigin: lang === 'ar' ? 'right' : 'left',
                      }}
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      const next = !player.sound;
                      setPlayer((prev) => ({ ...prev, sound: next }));
                      if (next) playSound('click', true);
                    }}
                    className="h-9 px-3 rounded-lg bg-[#F8FAFC] hover:bg-[#E0F5F1] text-[#334155] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    {player.sound ? (
                      <Volume2 className="w-3.5 h-3.5 text-[#0A8378]" />
                    ) : (
                      <VolumeX className="w-3.5 h-3.5 text-[#64748B]" />
                    )}
                    <span>{player.sound ? UI_COPY.hud.soundOn[lang] : UI_COPY.hud.soundOff[lang]}</span>
                  </button>

                  {confirmingReset ? (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={handleResetConfirm}
                        className="h-9 px-3 rounded-lg bg-[#BE123C] text-white font-bold cursor-pointer"
                      >
                        {UI_COPY.hud.confirmReset[lang]}
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmingReset(false)}
                        className="h-9 px-3 rounded-lg bg-[#F1F5F9] text-[#334155] font-semibold cursor-pointer"
                      >
                        {UI_COPY.hud.cancel[lang]}
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmingReset(true)}
                      className="h-9 px-3 rounded-lg bg-[#F8FAFC] hover:bg-[#FFF1F2] hover:text-[#BE123C] text-[#45625E] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>{UI_COPY.hud.reset[lang]}</span>
                    </button>
                  )}
                </div>
              </div>
            </section>

            {/* Barcode Step Gate (Branch Mode) */}
            {barcodeGame && barcodeQrItem && (
              <BarcodeStepGate
                game={barcodeGame}
                stepNumber={barcodeStepIdx + 1}
                totalSteps={modeGames.length}
                qrItem={barcodeQrItem}
                alreadyScanned={player.doneQR.includes(barcodeQrItem.code)}
                lang={lang}
                onConfirmScan={handleVerifyQr}
                onSkipToPlay={() => {
                  const g = barcodeGame;
                  setBarcodeGateForId(null);
                  setActiveGameId(g.id);
                  if (adminConfig.autoPlayMusic && player.sound) {
                    const track = findTrackForGame(g.id);
                    if (track) playBackgroundTrack(track);
                  }
                }}
                onBack={() => setBarcodeGateForId(null)}
              />
            )}

            {/* Active Playable Game Stage */}
            {activeGame && !barcodeGame && (
              <GameStage
                game={activeGame}
                nextGame={nextGameAfterActive}
                nextQrItem={nextQrAfterActive}
                mode={player.mode}
                lang={lang}
                sound={player.sound}
                trackTitle={activeTrack?.title ?? null}
                onToggleSound={() => {
                  const next = !player.sound;
                  setPlayer((prev) => ({ ...prev, sound: next }));
                  if (next && activeTrack) {
                    playBackgroundTrack(activeTrack);
                  } else {
                    stopBackgroundMusic();
                  }
                }}
                onClose={() => {
                  stopBackgroundMusic();
                  setActiveGameId(null);
                }}
                onGoNext={handleSelectGame}
                onAward={handleGameAward}
              />
            )}

            {/* Quick QR Scanner Strip (only highlighted in Branch Mode) */}
            {player.mode === 'branch' && !activeGame && !barcodeGame && (
              <QrPanel
                qrItems={adminConfig.qrItems}
                doneQR={player.doneQR}
                lang={lang}
                onVerify={handleVerifyQr}
              />
            )}

            {/* Stacked Vertical Games List (تحت بعض بالاسم والصورة) */}
            <GamesList
              mode={player.mode}
              games={modeGames}
              qrItems={adminConfig.qrItems}
              doneQR={player.doneQR}
              completedGames={player.completedGames}
              requireBarcode={adminConfig.requireBarcodeInBranch}
              lang={lang}
              onSelectGame={handleSelectGame}
            />

            {/* Recent Points Activity */}
            {player.activity.length > 0 && (
              <section className="bg-white rounded-2xl border border-[#D5E6E3] p-5 sm:p-6 space-y-3">
                <h2 className="text-base font-bold text-[#0F2A27]">
                  {lang === 'ar' ? 'آخر النقاط المكتسبة' : 'Recent activity'}
                </h2>
                <div className="divide-y divide-[#F1F5F9]">
                  {player.activity.slice(0, 5).map((entry) => (
                    <div
                      key={entry.id}
                      className="py-2.5 flex items-center justify-between gap-4 text-sm"
                    >
                      <span className="text-[#334155] truncate">{entry.label[lang]}</span>
                      <span className="font-mono font-bold text-[#0A8378] tabular-nums shrink-0">
                        +{entry.points}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </main>

      {/* Quiet Footer — Updated with Smartek collaboration, AppLogo, and PWA Install */}
      <footer className="border-t border-[#D5E6E3] bg-white mt-10">
        <div className="max-w-[1060px] mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#45625E]">
          <div className="flex items-center gap-2.5">
            <AppLogo
              logoDataUrl={adminConfig.logoDataUrl}
              appName={adminConfig.appName || UI_COPY.brand}
              size="sm"
            />
            <p>{UI_COPY.footerCopyright[lang]}</p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <PWAInstallButton lang={lang} />
            <p>{UI_COPY.reviewNotice[lang]}</p>
          </div>
        </div>
      </footer>

      {screen === 'play' && (
        <PlayBot
          player={player}
          games={allGames}
          qrItems={adminConfig.qrItems}
          onQuickVerifyQr={handleVerifyQr}
          onLaunchGame={handleSelectGame}
        />
      )}
    </div>
  );
}
