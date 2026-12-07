// KRAFT logo: a shield with a camera lens, drawn as vectors so it stays sharp at every size.
export function LogoMark({ size = 46 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <path d="M32 3 57 12v18c0 15.5-10.4 26.4-25 31C17.4 56.4 7 45.5 7 30V12z" fill="#0b2a4a" />
      <path d="M32 8.4 52 15.6V30c0 12.7-8.2 21.6-20 25.7C20.2 51.6 12 42.7 12 30V15.6z" fill="none" stroke="#f97316" strokeWidth="2.4" />
      <circle cx="32" cy="30" r="14" fill="#fff" />
      <circle cx="32" cy="30" r="9.5" fill="#0b2a4a" />
      <circle cx="32" cy="30" r="4.6" fill="#f97316" />
      <circle cx="35.4" cy="26.6" r="2.2" fill="#fff" />
    </svg>
  );
}

export default function Logo({ light = false, size = 46 }) {
  return (
    <span className={`logo ${light ? 'logo--light' : ''}`}>
      <LogoMark size={size} />
      <span className="logo__text">
        <b>KRAFT <i>CCTV</i></b>
        <small>SECURITY • SAFETY • TRUST</small>
      </span>
    </span>
  );
}
