export default function BrandMark({ className = "", title = "TerraGuard AI" }: { className?: string; title?: string }) {
  return (
    <svg className={`brand-symbol ${className}`} viewBox="0 0 64 64" role="img" aria-label={title}>
      <defs>
        <linearGradient id="tg-shield" x1="10" y1="7" x2="55" y2="57" gradientUnits="userSpaceOnUse">
          <stop stopColor="#45E6BD"/>
          <stop offset=".58" stopColor="#10B981"/>
          <stop offset="1" stopColor="#0E8B78"/>
        </linearGradient>
        <linearGradient id="tg-signal" x1="18" y1="19" x2="49" y2="47" gradientUnits="userSpaceOnUse">
          <stop stopColor="#67E8F9"/>
          <stop offset="1" stopColor="#22B8CF"/>
        </linearGradient>
      </defs>
      <path d="M32 4.5 55 13v17.4c0 13.7-8.8 24.3-23 30.1C17.8 54.7 9 44.1 9 30.4V13L32 4.5Z" fill="#091B25" stroke="url(#tg-shield)" strokeWidth="2.4" strokeLinejoin="round"/>
      <path d="M17 39.5c5.1-4 10.1-5.9 15-5.9s9.9 1.9 15 5.9M20.5 45c4-2.7 7.8-4 11.5-4s7.5 1.3 11.5 4M25 50c2.4-1.3 4.7-2 7-2s4.6.7 7 2" fill="none" stroke="url(#tg-shield)" strokeWidth="2.2" strokeLinecap="round"/>
      <path d="M13.5 35.2C15.5 19.8 26.6 11.7 40 14c7.5 1.3 11.4 6.4 11.1 13.3" fill="none" stroke="url(#tg-signal)" strokeWidth="1.8" strokeLinecap="round"/>
      <path d="m46.8 15.1 4.1 2.4-2.4 4.1-4.1-2.4 2.4-4.1Z" fill="#67E8F9"/>
      <circle cx="14.1" cy="35.2" r="2.3" fill="#45E6BD"/>
      <path d="M24.5 27.8c2.1-3.7 4.6-5.5 7.5-5.5s5.4 1.8 7.5 5.5" fill="none" stroke="#D9FFF4" strokeOpacity=".8" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  );
}
