import type { Stat as S } from '../data/projects'

const fmt = (s: S) =>
  (s.prefix ?? '') +
  s.value.toLocaleString('en-US', { minimumFractionDigits: s.decimals ?? 0, maximumFractionDigits: s.decimals ?? 0 }) +
  (s.suffix ?? '')

// Final value is in the markup (readable without JS); revealAll() counts it up on enter.
export default function Stat({ s }: { s: S }) {
  return (
    <div className="border-t rule pt-4">
      <p
        className="display text-5xl md:text-6xl"
        data-count
        data-to={s.value}
        data-decimals={s.decimals ?? 0}
        data-prefix={s.prefix ?? ''}
        data-suffix={s.suffix ?? ''}
        aria-label={fmt(s)}
      >
        {fmt(s)}
      </p>
      <p className="mt-2 max-w-[24ch] text-sm muted">{s.label}</p>
    </div>
  )
}
