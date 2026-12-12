import { cn } from "@/lib/utils"

/** Head and neck outline, shared by the fill and the texture clip. */
const HEAD =
  "M172 80 C166 66 148 58 126 60 C100 62 80 74 72 96 C66 112 68 126 72 140 C74 170 72 200 70 240 L178 240 C176 210 174 180 174 158 C174 142 176 130 174 120 C173 116 172 113 170 110 Z"

/**
 * A red-tailed hawk's head in profile, drawn to the real anatomy: flat
 * crown, heavy brow ridge shading the eye, yellow cere, short hooked
 * beak, pale throat, and the dark malar stripe below the eye. Mirrored
 * to face left, toward the page copy; the neck fades into the
 * background. It blinks every few seconds (not under
 * prefers-reduced-motion). Decorative, so hidden from screen readers.
 */
export function Hawk({ className }: { className?: string }) {
  return (
    <svg viewBox="60 50 150 190" aria-hidden className={cn(className)}>
      <style>{`
        .hawk-lid { transform-box: fill-box; transform-origin: top; transform: scaleY(0); animation: hawk-blink 4.5s infinite; }
        @keyframes hawk-blink { 0%, 90%, 100% { transform: scaleY(0) } 93%, 95% { transform: scaleY(1) } }
        @media (prefers-reduced-motion: reduce) { .hawk-lid { animation: none } }
      `}</style>
      <defs>
        <linearGradient id="hawk-head" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--walnut)" />
          <stop offset=".5" stopColor="var(--tawny)" />
          <stop offset="1" stopColor="var(--tawny)" />
        </linearGradient>
        <linearGradient id="hawk-beak" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--muted-foreground)" />
          <stop offset=".55" stopColor="var(--graphite)" />
          <stop offset="1" stopColor="var(--foreground)" />
        </linearGradient>
        <radialGradient id="hawk-iris" cx=".45" cy=".4" r=".6">
          <stop offset="0" stopColor="var(--tawny)" />
          <stop offset="1" stopColor="var(--walnut)" />
        </radialGradient>
        <linearGradient id="hawk-throat" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--paper)" />
          <stop offset="1" stopColor="var(--throat)" />
        </linearGradient>
        <linearGradient id="hawk-fade-g" x1="0" y1="0" x2="0" y2="1">
          <stop offset=".72" stopColor="var(--background)" />
          <stop offset="1" stopColor="var(--background)" stopOpacity="0" />
        </linearGradient>
        <mask id="hawk-fade">
          <rect x="0" y="0" width="240" height="240" fill="url(#hawk-fade-g)" />
        </mask>
        <clipPath id="hawk-clip">
          <path d={HEAD} />
        </clipPath>
      </defs>

      {/* Drawn facing right; mirrored about the viewBox centre. */}
      <g transform="translate(270 0) scale(-1 1)">
        <g mask="url(#hawk-fade)">
          <path fill="url(#hawk-head)" d={HEAD} />
          {/* Pale throat. */}
          <path
            fill="url(#hawk-throat)"
            d="M170 112 C175 118 176 128 174 140 C172 156 174 186 176 214 L178 240 L134 240 C136 210 138 182 144 158 C150 136 158 120 170 112 Z"
          />
          {/* Tawny cheek, then the dark malar stripe below the eye. */}
          <path
            fill="var(--feather)"
            opacity=".8"
            d="M126 100 C140 104 154 108 168 112 C162 122 152 128 142 130 C130 130 122 120 126 100 Z"
          />
          <path
            fill="var(--walnut)"
            d="M160 111 C152 118 144 128 140 140 C138 148 137 156 137 164 C142 150 150 134 164 116 Z"
          />
          {/* Feather scallops on the crown and nape, and throat streaks. */}
          <g
            clipPath="url(#hawk-clip)"
            fill="none"
            stroke="var(--walnut)"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity=".45"
          >
            <path d="M96 70 q6 4 12 2 M114 64 q6 4 12 2 M84 86 q6 4 12 2 M102 82 q6 4 12 2 M120 76 q6 4 12 2 M80 104 q6 4 12 2 M98 100 q6 4 12 2 M76 124 q6 4 12 2 M94 120 q6 4 12 2 M112 118 q6 4 12 2 M72 146 q6 4 12 2 M90 142 q6 4 12 2 M108 140 q6 4 12 2 M68 168 q6 4 12 2 M86 164 q6 4 12 2 M104 162 q6 4 12 2 M120 160 q6 4 12 2 M64 190 q6 4 12 2 M82 186 q6 4 12 2 M100 184 q6 4 12 2 M116 182 q6 4 12 2" />
          </g>
          <path
            fill="none"
            stroke="var(--feather)"
            strokeWidth="1.3"
            strokeLinecap="round"
            opacity=".6"
            d="M150 168 l-1 7 M156 184 l-1 7 M146 196 l-1 7 M154 206 l-1 7"
          />
        </g>

        {/* Brow ridge - the overhang that gives a hawk its glare. */}
        <path
          fill="var(--walnut)"
          d="M128 82 C142 72 162 72 178 82 C170 85 162 88 156 89 C146 86 136 84 128 82 Z"
        />
        {/* Eye, with the brow's shadow over its top edge. */}
        <circle cx="155" cy="93" r="10" fill="var(--foreground)" />
        <circle cx="155" cy="93" r="8.5" fill="url(#hawk-iris)" />
        <circle cx="156" cy="93.5" r="4.2" fill="var(--foreground)" />
        <circle
          cx="152.5"
          cy="90"
          r="1.7"
          fill="var(--background)"
          opacity=".85"
        />
        {/* Eyelid: rests folded up under the brow, sweeps down to blink. */}
        <circle
          cx="155"
          cy="93"
          r="10.5"
          fill="var(--walnut)"
          className="hawk-lid"
        />
        <path
          fill="var(--walnut)"
          opacity=".9"
          d="M143 86 C151 81 163 81 171 86 C165 89 159 90 155 90 C151 90 147 89 143 86 Z"
        />
        {/* Cere and nostril. */}
        <path
          fill="var(--gold)"
          d="M172 80 C176 78 181 79 185 82 L186 104 C180 106 175 108 170 110 C172 100 172 90 172 80 Z"
        />
        <ellipse cx="179" cy="91" rx="2.3" ry="1.5" fill="var(--walnut)" />
        {/* Upper mandible: continues the forehead line, then hooks. */}
        <path
          fill="url(#hawk-beak)"
          d="M184 81 C192 82 198 87 201 96 C204 106 202 118 195 128 C195 121 193 116 189 113 C186 111 183 110 179 110 L186 104 Z"
        />
        <path
          fill="var(--graphite)"
          d="M170 110 C177 110 184 111 189 113 C186 117 180 119 175 118 C172 117 170 115 169 113 Z"
        />
        {/* Gape line and a highlight along the beak's ridge. */}
        <path
          fill="none"
          stroke="var(--walnut)"
          strokeWidth="1.5"
          strokeLinecap="round"
          d="M189 113 C180 111 171 110 162 109"
        />
        <path
          fill="none"
          stroke="var(--input)"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity=".6"
          d="M187 85 C193 88 197 94 198 101"
        />
      </g>
    </svg>
  )
}
