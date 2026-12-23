import React from 'react';

interface BrandLogoProps {
  compact?: boolean;
  inverted?: boolean;
  showTagline?: boolean;
  className?: string;
}

/**
 * Custom vector brand mark inspired directly by the Linda Express Cargo flyer:
 * stylized wing sweeping across a coral globe grid, paired with bold Poppins typography.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  compact = false,
  inverted = false,
  showTagline = false,
  className = '',
}) => {
  const navyFill = inverted ? '#FFFFFF' : '#0B2545';
  const wingStroke = inverted ? '#0B2545' : '#FFFFFF';

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width={compact ? 36 : 44}
        height={compact ? 36 : 44}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Globe (right arc) */}
        <circle cx="37" cy="33" r="17" stroke="#F26430" strokeWidth="3.2" fill="none" />
        <ellipse cx="37" cy="33" rx="8.5" ry="17" stroke="#F26430" strokeWidth="2.4" fill="none" />
        <path d="M21 26H53" stroke="#F26430" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M20 33H54" stroke="#F26430" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M22 40H52" stroke="#F26430" strokeWidth="2.2" strokeLinecap="round" />
        {/* Stylized Wing sweeping left-to-bottom */}
        <path
          d="M11 8C16 14 25 19 32 25C36 28.5 39 34 39 41C39 46.5 36.5 51 32 54C26 52 19 46 15.5 37C12.5 29 12 18 11 8Z"
          fill={navyFill}
        />
        <path
          d="M14.5 19C20 22.5 25.5 26.5 29.5 31.5"
          stroke={wingStroke}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M14.5 26.5C19.5 29.5 25 33.5 28.5 38.5"
          stroke={wingStroke}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M16 34C20 36.5 24.5 40 27.5 44.5"
          stroke={wingStroke}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>

      <div className="leading-none">
        <div
          className={`font-extrabold tracking-tight ${
            compact ? 'text-[17px]' : 'text-[20px]'
          } ${inverted ? 'text-white' : 'text-navy dark:text-white'}`}
        >
          LINDA
        </div>
        <div
          className={`font-bold uppercase tracking-[0.06em] text-coral ${
            compact ? 'text-[9.5px] mt-0.5' : 'text-[10.5px] mt-0.5'
          }`}
        >
          Express Cargo
        </div>
        {showTagline && (
          <div
            className={`mt-1 flex items-center gap-1.5 text-[9.5px] font-medium tracking-wider ${
              inverted ? 'text-slate-200' : 'text-slate-500 dark:text-slate-300'
            }`}
          >
            <span className="h-[1.5px] w-3.5 bg-coral rounded-full" />
            <span>Speed &amp; Safety</span>
            <span className="h-[1.5px] w-3.5 bg-coral rounded-full" />
          </div>
        )}
      </div>
    </div>
  );
};
