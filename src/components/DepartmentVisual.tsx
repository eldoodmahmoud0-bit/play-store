import {
  ScrollText,
  SprayCan,
  Package,
  Scale,
  ShoppingBag,
  Beef,
  Snowflake,
  Leaf,
  Shirt,
  Sparkles,
  Croissant,
  Apple,
  Fish,
  UtensilsCrossed,
  Monitor,
  Lamp,
  BedDouble,
  QrCode,
} from 'lucide-react';
import { QrItem } from '../types';
import { ImageWithFallback } from './ImageWithFallback';

interface VisualPreset {
  icon: typeof QrCode;
  bg: string;
  accent: string;
}

const DEPT_VISUALS: Record<string, VisualPreset> = {
  'QR-G01-01': { icon: ScrollText, bg: '#E0F5F1', accent: '#0A8378' },
  'QR-G02-01': { icon: SprayCan, bg: '#E6F2FE', accent: '#0284C7' },
  'QR-G03-01': { icon: Package, bg: '#FEF4DA', accent: '#D97706' },
  'QR-G04-01': { icon: Scale, bg: '#FEF4DA', accent: '#B45309' },
  'QR-G05-01': { icon: ShoppingBag, bg: '#E0F5F1', accent: '#0A8378' },
  'QR-G06-01': { icon: Beef, bg: '#FFE8E6', accent: '#C2410C' },
  'QR-G07-01': { icon: Snowflake, bg: '#E0F2FE', accent: '#0369A1' },
  'QR-G08-01': { icon: Leaf, bg: '#FEF4DA', accent: '#CA8A04' },
  'QR-G09-01': { icon: Shirt, bg: '#EDE9FE', accent: '#6D28D9' },
  'QR-G10-01': { icon: Snowflake, bg: '#E6F2FE', accent: '#0284C7' },
  'QR-G11-01': { icon: Sparkles, bg: '#FCE7F3', accent: '#BE185D' },
  'QR-G12-01': { icon: Croissant, bg: '#FEF4DA', accent: '#D97706' },
  'QR-G13-01': { icon: Apple, bg: '#DCFCE7', accent: '#15803D' },
  'QR-G14-01': { icon: Fish, bg: '#E0F2FE', accent: '#0284C7' },
  'QR-G15-01': { icon: UtensilsCrossed, bg: '#FFEDD5', accent: '#C2410C' },
  'QR-G16-01': { icon: Monitor, bg: '#E6F2FE', accent: '#1D4ED8' },
  'QR-G17-01': { icon: Lamp, bg: '#E0F5F1', accent: '#0F766E' },
  'QR-G18-01': { icon: BedDouble, bg: '#F3E8FF', accent: '#7E22CE' },
};

interface DepartmentVisualProps {
  item: QrItem;
  alt: string;
  className?: string;
}

export function DepartmentVisual({ item, alt, className = '' }: DepartmentVisualProps) {
  const preset = DEPT_VISUALS[item.code.toUpperCase()] ?? {
    icon: QrCode,
    bg: '#E0F5F1',
    accent: '#0A8378',
  };
  const Icon = preset.icon;

  if (item.imagePath) {
    return (
      <div className={`relative overflow-hidden ${className}`} style={{ backgroundColor: preset.bg }}>
        <ImageWithFallback
          src={item.imagePath}
          alt={alt}
          className="w-full h-full object-cover"
          fallbackBg={preset.bg}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden flex items-center justify-center ${className}`}
      style={{
        backgroundColor: preset.bg,
        backgroundImage: `radial-gradient(circle at 25% 20%, rgba(255,255,255,0.65), transparent 55%)`,
      }}
    >
      <div
        className="w-12 h-12 rounded-2xl bg-white/90 shadow-sm flex items-center justify-center border border-black/5"
        style={{ color: preset.accent }}
      >
        <Icon className="w-6 h-6" strokeWidth={2} />
      </div>
    </div>
  );
}
