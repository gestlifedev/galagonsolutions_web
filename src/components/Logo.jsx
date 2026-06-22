export default function Logo({ className = "" }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="44" height="44" rx="8" fill="#1a2744"/>
        <path d="M14 28V16L22 24L30 16V28" stroke="#c9a94e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="22" cy="13" r="3" fill="#c9a94e"/>
      </svg>
      <div>
        <p className="text-lg font-bold tracking-tight text-[#1a2744] leading-tight">GALAGON</p>
        <p className="text-[10px] tracking-[0.35em] text-[#7a8a9a] uppercase leading-tight">Solutions</p>
      </div>
    </div>
  );
}
