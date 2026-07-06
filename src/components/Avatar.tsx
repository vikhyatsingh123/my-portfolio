interface AvatarProps {
  src?: string;
  size?: number;
  className?: string;
}

export default function Avatar({ src, size = 200, className = '' }: AvatarProps) {
  return (
    <div className={`relative ${className}`} style={{ width: size, height: size }}>
      <div
        className="absolute inset-0 rounded-full bg-linear-to-br from-indigo-500 via-purple-500 to-cyan-500 animate-spin"
        style={{ animationDuration: '8s' }}
      />
      <div className="absolute inset-[3px] rounded-full bg-white dark:bg-gray-950" />
      <div className="absolute inset-[5px] rounded-full overflow-hidden bg-linear-to-br from-indigo-400 to-purple-600">
        {src ? (
          <img src={src} alt="Profile" className="w-full h-full object-cover" />
        ) : (
          <svg viewBox="0 0 120 140" className="w-full h-full" fill="none">
            <circle cx="60" cy="45" r="28" fill="rgba(255,255,255,0.25)" />
            <path d="M5 130 Q5 85 60 85 Q115 85 115 130" fill="rgba(255,255,255,0.2)" />
            <circle cx="60" cy="45" r="24" fill="rgba(255,255,255,0.9)" />
            <path d="M12 128 Q12 90 60 90 Q108 90 108 128" fill="rgba(255,255,255,0.85)" />
          </svg>
        )}
      </div>
      <div className="absolute bottom-3 right-3 w-4 h-4 bg-green-500 rounded-full border-2 border-white dark:border-gray-950 shadow-lg" />
    </div>
  );
}
