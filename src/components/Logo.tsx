/**
 * Tabashir wordmark — recreated as crisp, scalable text (matches the
 * "TABASHIR / Artificial Intelligence" lockup). Size it via the `size`
 * prop, which sets the wordmark font-size; the subtitle scales with it.
 *
 * To use the exact brand file instead, drop it in /public and swap this
 * for an <img>.
 */
export default function Logo({
  size = 20,
  showSub = true,
  className = '',
}: {
  size?: number;
  showSub?: boolean;
  className?: string;
}) {
  return (
    <span
      className={`logo ${className}`}
      style={{ fontSize: `${size}px` }}
      aria-label="Tabashir — Artificial Intelligence"
    >
      <span className="logo-word">TABASHIR</span>
      {showSub && <span className="logo-sub">Artificial Intelligence</span>}
    </span>
  );
}
