interface NatomasLogoProps {
  variant?: 'hero' | 'light' | 'dark';
  size?: 'nav' | 'large';
}

export function NatomasLogo({ variant = 'light', size = 'nav' }: NatomasLogoProps) {
  const isNav = size === 'nav';
  const mainTextColor = variant === 'light' ? 'text-[#0F2136]' : 'text-white';
  const subTextColor = variant === 'light' ? 'text-[#516170]' : 'text-white/90';

  return (
    <span
      className={`inline-flex items-center gap-2 sm:gap-3 min-w-0 max-w-full select-none ${
        variant === 'hero' ? 'drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]' : ''
      }`}
    >
      {/* Bold Custom Multi-Color Shield & Pipe-Wrench Crest */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 120 120"
        fill="none"
        aria-hidden="true"
        className={
          isNav
            ? 'w-9 h-9 min-[400px]:w-10 min-[400px]:h-10 sm:w-12 sm:h-12 xl:w-14 xl:h-14 shrink-0'
            : 'w-14 h-14 sm:w-20 sm:h-20 shrink-0'
        }
      >
        <defs>
          <linearGradient id="npdShieldGrad" x1="16" y1="10" x2="104" y2="112" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1B3A5C" />
            <stop offset="100%" stopColor="#0B192B" />
          </linearGradient>
          <linearGradient id="npdGoldGrad" x1="20" y1="14" x2="100" y2="106" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FDE047" />
            <stop offset="48%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>
        </defs>
        <path
          d="M60 8L104 24V58C104 86.5 84.5 104.5 60 113C35.5 104.5 16 86.5 16 58V24L60 8Z"
          fill="url(#npdShieldGrad)"
          stroke="url(#npdGoldGrad)"
          strokeWidth="5.5"
        />
        <path d="M25 32H55V56H25V32Z" fill="#1E3A5F" opacity="0.75" />
        <rect x="64" y="34" width="28" height="6" rx="2" fill="#E04F26" />
        <rect x="64" y="46" width="28" height="6" rx="2" fill="#F8FAFC" />
        <rect x="64" y="58" width="26" height="6" rx="2" fill="#E04F26" />
        <circle cx="34" cy="39" r="2.3" fill="#FDE047" />
        <circle cx="44" cy="39" r="2.3" fill="#FDE047" />
        <circle cx="39" cy="47" r="2.3" fill="#FDE047" />
        <circle cx="34" cy="54" r="2.3" fill="#FDE047" />
        <circle cx="44" cy="54" r="2.3" fill="#FDE047" />
        <rect x="20" y="65" width="80" height="12" rx="4" fill="url(#npdGoldGrad)" />
        <path
          d="M53 26H67C72 26 75 29 75 34V43C75 46 72 48 69 48H65V94C65 97 63 99 60 99C57 99 55 97 55 94V48H51C48 48 45 46 45 43V34C45 29 48 26 53 26Z"
          fill="#FFFFFF"
          stroke="#0B192B"
          strokeWidth="3"
        />
        <rect x="52" y="33" width="16" height="6" rx="2" fill="#F59E0B" />
      </svg>

      {/* Responsive Bold Multi-Color Wordmark (zero mobile overflow) */}
      <span className="flex flex-col leading-none min-w-0">
        <span
          className={`font-display font-black tracking-[-0.02em] uppercase truncate ${
            isNav
              ? 'text-[15.5px] min-[400px]:text-[18px] sm:text-[22px] xl:text-[25px]'
              : 'text-[22px] sm:text-[32px]'
          }`}
        >
          <span className="text-[var(--brand-accent-1)]">NATOMAS </span>
          <span className={mainTextColor}>PLUMBING</span>
        </span>
        <span
          className={`font-display font-bold uppercase truncate mt-0.5 sm:mt-1 ${
            isNav
              ? 'text-[8.5px] min-[400px]:text-[9.5px] sm:text-[10.5px] xl:text-[11.5px] tracking-[0.08em] sm:tracking-[0.13em]'
              : 'text-[10.5px] sm:text-[13px] tracking-[0.12em]'
          } ${subTextColor}`}
        >
          &amp; DRAINS · SACRAMENTO
        </span>
      </span>
    </span>
  );
}
