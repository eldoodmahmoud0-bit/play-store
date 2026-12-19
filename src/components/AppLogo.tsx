import { useState } from 'react';

interface AppLogoProps {
  logoDataUrl?: string | null;
  appName: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function AppLogo({
  logoDataUrl,
  appName,
  size = 'sm',
  className = '',
}: AppLogoProps) {
  const [defaultFailed, setDefaultFailed] = useState(false);

  const dims =
    size === 'lg'
      ? 'w-14 h-14 rounded-2xl'
      : size === 'md'
      ? 'w-11 h-11 rounded-xl'
      : 'w-9 h-9 rounded-lg';

  const imgSrc = logoDataUrl || (!defaultFailed ? '/logo.png' : null);

  if (imgSrc) {
    return (
      <div
        className={`${dims} overflow-hidden flex items-center justify-center shrink-0 ${
          logoDataUrl ? 'bg-white border border-[#D5E6E3] p-0.5' : 'bg-[#0A8378]'
        } ${className}`}
      >
        <img
          src={imgSrc}
          alt={appName}
          onError={() => {
            if (!logoDataUrl) setDefaultFailed(true);
          }}
          className="w-full h-full object-contain rounded-[inherit]"
        />
      </div>
    );
  }

  return (
    <div
      className={`${dims} bg-[#0A8378] text-white flex items-center justify-center shrink-0 shadow-[0_2px_8px_rgba(42,111,104,0.25)] ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 32 32"
        className={size === 'lg' ? 'w-8 h-8' : size === 'md' ? 'w-6 h-6' : 'w-5 h-5'}
        fill="none"
      >
        <path
          d="M11 11.5V9.5C11 6.74 13.24 4.5 16 4.5C18.76 4.5 21 6.74 21 9.5V11.5"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <rect
          x="6.5"
          y="10.5"
          width="19"
          height="16.5"
          rx="4"
          fill="currentColor"
          fillOpacity="0.18"
          stroke="currentColor"
          strokeWidth="2.2"
        />
        <path d="M14 15.2L20 18.75L14 22.3V15.2Z" fill="currentColor" />
      </svg>
    </div>
  );
}
