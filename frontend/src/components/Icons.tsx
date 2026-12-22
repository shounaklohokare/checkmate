// Authored icons: one stroke weight, drawn in currentColor unless noted.

export const SpinnerIcon = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
    <circle cx="12" cy="12" r="9" fill="none" stroke="var(--color-line-strong)" strokeWidth="2.5" />
    <path d="M21 12a9 9 0 0 0-9-9" fill="none" stroke="var(--color-accent)" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
)

// The brand mark: a king, the piece every puzzle here ends by trapping.
export const KingIcon = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
    <g fill="currentColor">
      <rect x="11" y="1" width="2" height="6" rx="0.6" />
      <rect x="9" y="2.75" width="6" height="2" rx="0.6" />
      <path d="M12 9.6C10.4 8.1 8.9 7.3 7.4 7.3 5.5 7.3 4 8.7 4 10.6c0 2.6 2 4.2 2.6 7.4h10.8c.6-3.2 2.6-4.8 2.6-7.4 0-1.9-1.5-3.3-3.4-3.3-1.5 0-3 .8-4.6 2.3Z" />
      <rect x="6" y="18.9" width="12" height="1.4" rx="0.5" />
      <rect x="4.75" y="21" width="14.5" height="2" rx="0.8" />
    </g>
  </svg>
)

export const ArrowIcon = ({ direction }: { direction: 'left' | 'right' }) => (
  <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">
    <path
      d={direction === 'left' ? 'M10 3 5 8l5 5' : 'M6 3l5 5-5 5'}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.75, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

export const HintIcon = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 16 16" className={className} aria-hidden="true" focusable="false">
    <path {...stroke} d="M6 12.25h4M6.75 14.5h2.5M8 1.5a4.5 4.5 0 0 0-2.6 8.17c.37.27.6.68.6 1.13v.2h4v-.2c0-.45.23-.86.6-1.13A4.5 4.5 0 0 0 8 1.5Z" />
  </svg>
)

export const EyeIcon = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 16 16" className={className} aria-hidden="true" focusable="false">
    <path {...stroke} d="M1.25 8S3.75 3.25 8 3.25 14.75 8 14.75 8 12.25 12.75 8 12.75 1.25 8 1.25 8Z" />
    <circle {...stroke} cx="8" cy="8" r="2.1" />
  </svg>
)

export const ResetIcon = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 16 16" className={className} aria-hidden="true" focusable="false">
    <path {...stroke} d="M2.5 2.75v3.5H6" />
    <path {...stroke} d="M2.9 10a5.4 5.4 0 1 0 .45-4.55L2.5 6.25" />
  </svg>
)

export const CheckIcon =({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 16 16" className={className} aria-hidden="true" focusable="false">
    <path d="M3.5 8.5 6.5 11.5 12.5 4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const CloseIcon = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 16 16" className={className} aria-hidden="true" focusable="false">
    <path {...stroke} d="M4 4l8 8M12 4l-8 8" />
  </svg>
)

export const SoundIcon = ({ className = '', on }: { className?: string; on: boolean }) => (
  <svg viewBox="0 0 16 16" className={className} aria-hidden="true" focusable="false">
    <path {...stroke} d="M2 6v4h2.5L8 13V3L4.5 6H2Z" />
    {on ? (
      <path {...stroke} d="M10.5 5.75a3.2 3.2 0 0 1 0 4.5M12.5 3.75a6 6 0 0 1 0 8.5" />
    ) : (
      <path {...stroke} d="M10.5 6l4 4M14.5 6l-4 4" />
    )}
  </svg>
)

// GitHub's mark (Octicons mark-github), filled rather than stroked, for the footer credit.
export const GitHubIcon = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 16 16" className={className} aria-hidden="true" focusable="false">
    <path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
  </svg>
)

// The Return key glyph, for the Enter shortcut hint.
export const EnterIcon = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 16 16" className={className} aria-hidden="true" focusable="false">
    <path {...stroke} d="M12.5 3v4.5a2 2 0 0 1-2 2H3.5M6.5 6.5l-3 3 3 3" />
  </svg>
)
