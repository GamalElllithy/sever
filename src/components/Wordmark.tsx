type Props = { className?: string }

/**
 * SÉVER wordmark: Instrument Serif letterforms with the accent of the É
 * extended into the house's diagonal cut.
 */
export default function Wordmark({ className = '' }: Props) {
  return (
    <span className={`wordmark ${className}`} role="img" aria-label="SÉVER">
      <span aria-hidden="true">SÉVER</span>
      <i className="wm-slash" aria-hidden="true" />
    </span>
  )
}
