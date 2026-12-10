// The K mark alone, traced from the company's poster (used in the chat box).
export function LogoMark({ size = 46, light = false }) {
  const dark = light ? '#fff' : '#050a14';
  return (
    <svg width={size} height={size} viewBox="46 28 340 340" aria-hidden="true">
      <path fill={dark} d="M46 55 122 128 46 196zM222 208 385 348H250L153 270z" />
      <path fill="#0a66c2" d="M46 195 222 47h160C262 98 140 205 46 348z" />
    </svg>
  );
}

// The full logo is cut from the poster itself; the white version is for dark backgrounds.
export default function Logo({ light = false }) {
  return <img className={`logo ${light ? 'logo--light' : ''}`} src={light ? '/images/logo-light.png' : '/images/logo.png'} width={960} height={231} alt="KRAFT Enterprises, Surveillance & Security Solutions" />;
}
