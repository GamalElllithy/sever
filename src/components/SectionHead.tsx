type Props = { num: string; label: string; note?: string }

/** Numbered section rule used at the top of every section. */
export default function SectionHead({ num, label, note }: Props) {
  return (
    <div className="flex items-start justify-between gap-6 border-t border-bone/15 pt-4">
      <div className="flex items-baseline gap-4">
        <span className="mono text-mag">{num}</span>
        <span className="mono text-bone/80">{label}</span>
      </div>
      {note ? <span className="mono-sm hidden max-w-[22ch] text-right text-bonedim sm:block">{note}</span> : null}
    </div>
  )
}
