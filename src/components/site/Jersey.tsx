import { team } from "@/data/site"

/** The letter shapes and the stitched double outline are artwork, not a font. */
export function Jersey() {
  return (
    <h1>
      <span className="sr-only">
        {team.name}, FRC Team {team.number}
      </span>
      <svg viewBox="0 0 510 260" aria-hidden="true" fill="currentColor">
        <defs>
          <path
            id="jersey-w"
            d="M0 0H22V10H18L23 43 31 13H41L49 43 54 10H50V0H72V10H68L57 62H42L36 39 30 62H15L4 10H0Z"
          />
          <path
            id="jersey-a"
            fillRule="evenodd"
            d="M0 62V52H4L15 10H11V0H42L55 52H59V62H34V52H39L37 44H21L19 52H24V62ZM24 33H34L29 12Z"
          />
          <path
            id="jersey-five"
            d="M0 0H83V29H30V60L41 51H67L83 67V135L66 152H17L0 135V111H30V124H53V80H30V88H0Z"
          />
          <g id="jersey-digits">
            <path d="M0 17L17 0H66L83 17V65L30 111V124H55V111H83V152H0V97L53 51V28H30V47H0Z" />
            <use href="#jersey-five" x="99" />
            <use href="#jersey-five" x="198" />
            <path
              transform="translate(297)"
              fillRule="evenodd"
              d="M0 81L42 0H80V89H91V116H80V152H49V116H0ZM28 89H49V46Z"
            />
          </g>
        </defs>
        <g transform="translate(2 0)">
          <use
            href="#jersey-w"
            transform="translate(0 27) rotate(-10) scale(.94 1)"
          />
          <use
            href="#jersey-a"
            transform="translate(72 14) rotate(-7) scale(.96 1)"
          />
          <path
            transform="translate(137 7) rotate(-4) scale(.95 1)"
            fillRule="evenodd"
            d="M0 0H46L55 9V29L47 37 54 52H59V62H40L29 39H21V52H26V62H0V52H5V10H0ZM21 11V28H39V11Z"
          />
          <path
            transform="translate(201 3) rotate(-1) scale(.95 1)"
            d="M0 0H25V10H21V24H39V10H35V0H60V10H55V52H60V62H35V52H39V36H21V52H25V62H0V52H5V10H0Z"
          />
          <use
            href="#jersey-a"
            transform="translate(266 2) rotate(2) scale(.95 1)"
          />
          <use
            href="#jersey-w"
            transform="translate(329 4) rotate(5) scale(.95 1)"
          />
          <path
            transform="translate(405 11) rotate(7) scale(.94 1)"
            d="M0 0H25V10H21V26L35 10H31V0H57V10H52L36 29 53 52H58V62H32V52H36L25 37 21 42V52H25V62H0V52H5V10H0Z"
          />
          <path
            transform="translate(468 19) rotate(10) scale(.81 1)"
            d="M9 0H43L52 9V20H36V12H16V24H43L52 33V53L43 62H9L0 53V42H16V50H36V37H9L0 28V9Z"
          />
        </g>
        <g transform="translate(61 97)" strokeLinejoin="miter">
          <use href="#jersey-digits" stroke="var(--gold)" strokeWidth="10" />
          <use
            href="#jersey-digits"
            stroke="var(--team)"
            strokeWidth="5"
            paintOrder="stroke"
          />
        </g>
      </svg>
    </h1>
  )
}
