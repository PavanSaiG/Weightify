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
            id="comet-gradient"
            x1="12"
            y1="2"
            x2="12"
            y2="22"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#007CF0" />
            <stop offset="1" stopColor="#F900B3" />
          </linearGradient>
        </defs>
        <path
          d="M12 2C12 2 13.6 7.6 22 8C16.4 9.6 14 14 14 14C14 14 12.4 8.4 4 8C9.6 6.4 12 2 12 2Z"
          fill="url(#comet-gradient)"
          transform="rotate(15 12 12)"
        />
        <path
          d="M15 14C15 14 16 18.4 21 20C17.2 20.8 16 22 16 22C16 22 15 17.6 10 16C12.8 15.2 15 14 15 14Z"
          fill="url(#comet-gradient)"
          transform="rotate(15 12 12)"
        />
      </svg>
      <span className="font-bold text-lg font-headline">Weightify</span>
    </div>
  );
}
