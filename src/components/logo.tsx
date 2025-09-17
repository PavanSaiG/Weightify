export function Logo() {
  return (
    <div className="flex items-center gap-2">
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6"
      >
        <defs>
          <linearGradient
            id="scale-gradient"
            x1="3"
            y1="3"
            x2="21"
            y2="21"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#007CF0" />
            <stop offset="1" stopColor="#F900B3" />
          </linearGradient>
        </defs>
        {/* Base of the scale */}
        <path d="M4 20H20" stroke="url(#scale-gradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 16V20" stroke="url(#scale-gradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>

        {/* The 'W' shape integrated with the scale plates */}
        <path d="M4 12L8 4L12 12L16 4L20 12" stroke="url(#scale-gradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>

        {/* Scale top bar/beam */}
        <path d="M2 4H22" stroke="url(#scale-gradient)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
      <span className="font-bold text-lg font-headline">Weightify</span>
    </div>
  );
}
