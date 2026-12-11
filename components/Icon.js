// One small icon set, drawn here so no icon library is needed.
const P = {
  home: 'M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6',
  plug: 'M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4',
  receipt: 'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6',
  network: 'M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4M6 16v-4h12v4',
  intercom: 'M7 3h10v18H7zM12 9.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM10 14h4M10 17h4',
  flame: 'M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-2 1-4 2-5 0 2 1 3 2 3 1-3 0-6 2-9z',
  server: 'M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01',
  radio: 'M8 9h8v12H8zM10 9V3M11 13h2M11 17h2',
  monitor: 'M3 5h18v12H3zM8 21h8M12 17v4',
  camera: 'M3 7h13a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1zm14 3 5-3v8l-5-3M7 19h6M10 15v4',
  recorder: 'M3 8h18v8H3zM7 12h.01M11 12h6',
  fingerprint: 'M12 11v3a6 6 0 0 1-1.5 4M8 11a4 4 0 0 1 8 0v2a12 12 0 0 1-.8 5M5 12v-1a7 7 0 0 1 14 0v3M8.5 14.5A8 8 0 0 1 7 18M4 8a9 9 0 0 1 16 0',
  lock: 'M6 11h12v9H6zM9 11V8a3 3 0 0 1 6 0v3M12 14v3',
  door: 'M5 21V4h14v17M12 4v17M9 12h.01M15 12h.01M3 21h18',
  tools: 'M14.7 6.3a4 4 0 0 0-5 5L3 18v3h3l6.7-6.7a4 4 0 0 0 5-5l-2.5 2.5-3-3z',
  shield: 'M12 3l8 3v6c0 5-3.4 8-8 9-4.6-1-8-4-8-9V6zM8.5 12l2.5 2.5 4.5-4.5',
  factory: 'M3 21V10l6 4v-4l6 4V5h6v16zM7 18h2M12 18h2M17 18h2',
  team: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zm-7 9a7 7 0 0 1 14 0M17 5a3 3 0 0 1 0 6M18 14a6 6 0 0 1 4 6',
  headset: 'M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v5H5a1 1 0 0 1-1-1zm16 0h-3v5h2a1 1 0 0 0 1-1zM17 19a4 3 0 0 1-4 2h-1',
  rupee: 'M7 5h10M7 9h10M7 5h3a4 4 0 0 1 0 8H7l7 7',
  handshake: 'M3 8l4-2 4 2 3-1 7 2v6l-3 1-4 4-3-2-4-3-4-1zM11 8l-3 4a2 2 0 0 0 3 2l2-2 5 4',
  phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z',
  mail: 'M3 6h18v12H3zM3 7l9 7 9-7',
  pin: 'M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  check: 'M4 12.5l5 5L20 6.5',
  left: 'M15 5l-7 7 7 7',
  right: 'M9 5l7 7-7 7',
  down: 'M6 9l6 6 6-6',
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6L6 18',
  calendar: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
  send: 'M4 12l16-8-6 16-3-6zM11 14l9-10',
  up: 'M12 19V5M6 11l6-6 6 6',
  facebook: 'M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z',
  instagram: 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm5 13a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm5.2-9.3h.01',
  youtube: 'M3 8a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3zm7 1v6l5-3z',
  linkedin: 'M6 9v11M6 5.5v.01M11 20v-11M11 13a4 4 0 0 1 8 0v7',
};

export default function Icon({ name, size = 20, className = '' }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={P[name] || P.shield} />
    </svg>
  );
}

export function WhatsAppIcon({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
      <path d="M16 3C8.8 3 3 8.7 3 15.7c0 2.4.7 4.7 1.9 6.6L3 29l7-1.8a13.2 13.2 0 0 0 6 1.4c7.2 0 13-5.7 13-12.8S23.2 3 16 3zm0 23.3a11 11 0 0 1-5.5-1.5l-.4-.2-4.1 1.1 1.1-4-.3-.4a10.4 10.4 0 0 1-1.6-5.6C5.2 10 10 5.2 16 5.2S26.8 10 26.8 15.8 22 26.3 16 26.3zm6-7.8c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2l-1 1.2c-.2.2-.4.2-.7.1a8.9 8.9 0 0 1-4.5-3.9c-.3-.6.3-.5 1-1.8.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-1.2 1.2-1.4 2.9-.4 4.8 1.5 2.9 3.9 5.1 7.1 6.4 2.7 1.1 3.8.9 4.9.4.7-.4 1.5-1.1 1.7-1.8.2-.8.2-1.3.1-1.5z" />
    </svg>
  );
}
