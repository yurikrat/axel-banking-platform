export const AxelLogo = ({ className = "w-8 h-8" }: { className?: string }) => {
  return (
    <svg 
      viewBox="0 0 100 100" 
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Triângulo Axel em Cyan */}
      <path
        d="M50 10 L90 90 L10 90 Z"
        fill="url(#axelGradient)"
        stroke="none"
      />
      {/* Triângulo interno menor */}
      <path
        d="M50 40 L70 75 L30 75 Z"
        fill="#000000"
        stroke="none"
      />
      <defs>
        <linearGradient id="axelGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00e3FF" />
          <stop offset="100%" stopColor="#00a8cc" />
        </linearGradient>
      </defs>
    </svg>
  );
};

export const AxelLogoText = ({ className = "text-xl" }: { className?: string }) => {
  return (
    <span className={`font-bold ${className}`} style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
      axel
    </span>
  );
};
