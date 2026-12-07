// KRAFT logo: a dome security camera, drawn as vectors so it stays sharp at every size.
export function LogoMark({ size = 46 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="15" fill="#d92d27" />
      <rect x="11" y="15" width="42" height="9" rx="4.5" fill="#fff" />
      <path d="M15 27h34v3c0 11-7.6 20-17 20s-17-9-17-20z" fill="#fff" />
      <circle cx="32" cy="35" r="8.5" fill="#0f1b2d" />
      <circle cx="35" cy="32" r="2.6" fill="#fff" />
    </svg>
  );
}

export default function Logo({ light = false, size = 46 }) {
  return (
    <span className={`logo ${light ? 'logo--light' : ''}`}>
      <LogoMark size={size} />
      <span className="logo__text">
        <b>KRAFT</b>
        <small>CCTV &amp; SECURITY</small>
      </span>
    </span>
  );
}
