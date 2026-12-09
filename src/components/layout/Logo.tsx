/** Marca Casa Ulisses: um arco (casa) sobre uma linha d'água (canal). Substitua por um SVG oficial quando houver. */
export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <svg viewBox="0 0 32 32" className="h-8 w-8" fill="none" aria-hidden>
        <path d="M7 19V14a9 9 0 0 1 18 0v5" stroke="var(--color-ouro)" strokeWidth="1.6" />
        <path d="M4 23c2.4 0 2.4-1.6 4.8-1.6S11.2 23 13.6 23s2.4-1.6 4.8-1.6S20.8 23 23.2 23 25.6 21.4 28 21.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
      <span className="font-display text-[21px] leading-none tracking-[0.02em]">Casa Ulisses</span>
    </span>
  )
}
