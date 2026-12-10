/*
PROGRAM NAME: BadgePreview.jsx
DESCRIPTION: Reusable SVG specialization badge preview component.
AUTHOR: Prudenciado, Rhona-Mae
DATE COMPILED: DEC. 07, 2026

================================================================================
     DATE                      DESCRIPTION                    PROGRAMMER NAME   
================================================================================
  12/07/2026                     INITIAL                            RMP         
  12/10/2026                 ADDED SOP HEADER                       RMP         
================================================================================
*/

import { ISSUED_DATE } from '../utils/badgeSvg.js';

function BadgePreview({ trackName, learnerName }) {
  return (
    <svg
      viewBox="0 0 600 240"
      className="w-full max-w-md rounded-xl border border-[#EFCD68]/50 shadow-sm"
      role="img"
      aria-label={`${trackName} Specialization Badge for ${learnerName || 'Navig8 Learner'}`}
    >
      <rect width="600" height="240" rx="14" fill="#161925" />
      <rect
        x="14"
        y="14"
        width="572"
        height="212"
        rx="10"
        fill="#1c2436"
        stroke="#03C988"
        strokeOpacity="0.45"
      />
      <text x="36" y="54" fill="#03C988" fontFamily="monospace" fontSize="13" letterSpacing="2">
        NAVIG8.TECH VERIFIED PATHWAY
      </text>
      <text x="36" y="102" fill="#F3F4F6" fontFamily="sans-serif" fontSize="25" fontWeight="bold">
        {trackName}
      </text>
      <text x="36" y="140" fill="#EFCD68" fontFamily="sans-serif" fontSize="15">
        Awarded to: {learnerName || 'Navig8 Learner'}
      </text>
      <text x="36" y="196" fill="#99A3B6" fontFamily="monospace" fontSize="12">
        Completed: {ISSUED_DATE} &middot; Structured Career Roadmap
      </text>
    </svg>
  );
}

export default BadgePreview;
