// Fallback illustrated portrait for the ID card when no photo is set.

export function Avatar({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 250" role="img" aria-label="Illustrated portrait of MADDY">
      <defs>
        <radialGradient id="av-skin" cx="45%" cy="40%" r="65%">
          <stop offset="0" stopColor="#c88a5e" />
          <stop offset="1" stopColor="#a86c45" />
        </radialGradient>
      </defs>

      {/* body sits a little higher so the neck isn't stretched */}
      <g transform="translate(0 -12)">
        {/* hoodie body and shoulders */}
        <path d="M18 262 C 20 205 42 186 78 178 L 122 178 C 158 186 180 205 182 262 Z" fill="#17161c" />
        {/* tee showing through the open zip */}
        <path d="M78 178 L 122 178 L 116 262 L 84 262 Z" fill="#9db5a2" />
        <path d="M84 182 Q 100 196 116 182" fill="none" stroke="#86a08c" strokeWidth="3" />
        {/* hood lining around the neck */}
        <path d="M70 180 C 74 196 86 204 100 204 C 114 204 126 196 130 180" fill="none" stroke="#26252d" strokeWidth="7" strokeLinecap="round" />
        {/* zip edges */}
        <path d="M82 192 L 86 262 M118 192 L 114 262" stroke="#2b2a33" strokeWidth="3" />
        {/* small logo on the chest */}
        <circle cx="140" cy="222" r="4" fill="#e3141e" />
        <circle cx="148" cy="222" r="4" fill="#2f81f7" />

        {/* neck */}
        <path d="M84 150 L 84 180 Q 100 190 116 180 L 116 150 Z" fill="#a86c45" />
        <path d="M84 168 Q 100 176 116 168" fill="none" stroke="#94593a" strokeWidth="2" opacity="0.6" />
        {/* thin chain */}
        <path d="M86 176 Q 100 190 114 176" fill="none" stroke="#e8d9a8" strokeWidth="1.4" />
      </g>

      {/* ears */}
      <ellipse cx="57" cy="112" rx="8" ry="12" fill="#b0724a" />
      <ellipse cx="143" cy="112" rx="8" ry="12" fill="#b0724a" />

      {/* face */}
      <path d="M58 98 C 58 66 76 52 100 52 C 124 52 142 66 142 98 C 142 128 130 154 100 160 C 70 154 58 128 58 98 Z" fill="url(#av-skin)" />
      {/* stubble along the jaw */}
      <path d="M66 126 C 74 148 88 158 100 160 C 112 158 126 148 134 126 C 128 140 114 150 100 151 C 86 150 72 140 66 126 Z" fill="#3a2418" opacity="0.28" />

      {/* hair: thick, wavy, swept up */}
      <path
        d="M54 104 C 46 70 62 40 92 34 C 112 28 136 34 146 52 C 156 70 150 92 146 104 C 142 88 136 76 126 70 C 114 76 96 74 84 68 C 74 74 64 86 60 104 Z"
        fill="#16110f"
      />
      <path d="M70 52 C 80 38 100 30 120 36 C 108 40 98 46 92 54 C 86 48 78 48 70 52 Z" fill="#2a201b" />
      <path d="M98 40 C 110 34 128 38 138 50 C 128 46 116 46 108 50 Z" fill="#2a201b" />

      {/* brows */}
      <path d="M72 92 Q 82 86 92 90" fill="none" stroke="#16110f" strokeWidth="4" strokeLinecap="round" />
      <path d="M108 90 Q 118 86 128 92" fill="none" stroke="#16110f" strokeWidth="4" strokeLinecap="round" />
      {/* smiling eyes */}
      <path d="M74 104 Q 82 98 90 104" fill="none" stroke="#1b1311" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M110 104 Q 118 98 126 104" fill="none" stroke="#1b1311" strokeWidth="3.4" strokeLinecap="round" />
      {/* nose */}
      <path d="M100 106 Q 97 120 92 124 Q 100 128 108 124" fill="none" stroke="#8e5535" strokeWidth="2.4" strokeLinecap="round" />
      {/* cheeks */}
      <ellipse cx="76" cy="120" rx="8" ry="5" fill="#d5866a" opacity="0.35" />
      <ellipse cx="124" cy="120" rx="8" ry="5" fill="#d5866a" opacity="0.35" />
      {/* moustache */}
      <path d="M84 132 C 90 127 97 128 100 131 C 103 128 110 127 116 132 C 110 132 104 134 100 134 C 96 134 90 132 84 132 Z" fill="#16110f" />
      {/* big smile */}
      <path d="M84 136 Q 100 152 116 136 Z" fill="#fff" />
      <path d="M84 136 Q 100 152 116 136" fill="none" stroke="#5e2d22" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  )
}
