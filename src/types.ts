export type Language = 'ar' | 'en';
export type PlayMode = 'branch' | 'home';
export type ZoneId = 'qr' | 'smart' | 'home';
export type AppScreen = 'entry' | 'play' | 'points' | 'admin';

export type GameId =
  | 'find-the-product'
  | 'department-explorer'
  | 'match-the-category'
  | 'smart-shopper'
  | 'price-detective'
  | 'shelf-organizer'
  | 'expiry-date-challenge'
  | 'grocery-memory'
  | 'quick-quiz'
  | 'word-scramble'
  | 'true-or-false'
  | 'shopping-puzzle'
  | 'build-your-shopping-list';

export interface LocalizedText {
  ar: string;
  en: string;
}

export interface QrItem {
  code: string;
  aisle: string;
  title: LocalizedText;
  department: LocalizedText;
  points: number;
  clue: LocalizedText;
  imagePath?: string;
  active?: boolean;
}

export interface LevelInfo {
  id: string;
  minPoints: number;
  nextPoints: number | null;
  title: LocalizedText;
  enLabel: string;
}

export interface GameMeta {
  id: GameId;
  zoneId: ZoneId;
  titleEn: string;
  titleAr: string;
  shortDesc: LocalizedText;
  maxPoints: number;
  durationMin: number;
  iconKey: string;
  imagePath: string;
  linkedQrCode?: string;
}

export interface GameOverride {
  enabled: boolean;
  titleAr: string;
  titleEn: string;
  maxPoints: number;
}

export interface ZoneMeta {
  id: ZoneId;
  title: LocalizedText;
  subtitle: LocalizedText;
  bgHex: string;
  imagePath: string;
  imageAlt: LocalizedText;
  accentColor: string;
}

export interface ActivityEntry {
  id: string;
  timestamp: number;
  label: LocalizedText;
  points: number;
  kind: 'qr' | 'game' | 'login';
}

export interface PlayerRecord {
  id: string;
  name: string;
  mode: PlayMode;
  pts: number;
  doneQR: string[];
  completedGames: Partial<Record<GameId, number>>;
  lastActive: number;
}

export interface AudioTrack {
  id: string;
  title: string;
  sourceType: 'url' | 'upload' | 'synth';
  src: string;
  gameId: GameId | 'all';
  volume: number;
  loop: boolean;
  enabled: boolean;
}

export interface AdminConfig {
  appName: string;
  logoDataUrl?: string | null;
  welcomeMessage: LocalizedText;
  requireBarcodeInBranch: boolean;
  autoPlayMusic: boolean;
  tracks: AudioTrack[];
  gameOverrides: Partial<Record<GameId, GameOverride>>;
  qrItems: QrItem[];
}

export interface PlayerState {
  id: string;
  name: string;
  mode: PlayMode;
  pts: number;
  doneQR: string[];
  completedGames: Partial<Record<GameId, number>>;
  lang: Language;
  sound: boolean;
  loggedIn: boolean;
  welcomeNotif: boolean;
  activity: ActivityEntry[];
}

export interface ToastMessage {
  id: string;
  text: string;
  tone: 'success' | 'info' | 'warning' | 'error';
}
