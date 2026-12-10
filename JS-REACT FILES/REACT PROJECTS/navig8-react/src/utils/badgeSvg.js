/*
PROGRAM NAME: badgeSvg.js
DESCRIPTION: Pure SVG generator and issued-date helper for Navig8 specialization badges.
AUTHOR: Prudenciado, Rhona-Mae
DATE COMPILED: DEC. 07, 2026

================================================================================
     DATE                      DESCRIPTION                    PROGRAMMER NAME   
================================================================================
  12/07/2026                     INITIAL                            RMP         
  12/10/2026                 ADDED SOP HEADER                       RMP         
================================================================================
*/

export const ISSUED_DATE = new Date().toISOString().slice(0, 10);

export function buildBadgeSvgString(trackName, learnerName) {
  const safeTrack = trackName.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const safeName = (learnerName || 'Navig8 Learner')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="240" viewBox="0 0 600 240">
  <rect width="600" height="240" rx="14" fill="#161925" stroke="#EFCD68" stroke-width="2"/>
  <rect x="14" y="14" width="572" height="212" rx="10" fill="#1c2436" stroke="#03C988" stroke-opacity="0.45"/>
  <text x="36" y="54" fill="#03C988" font-family="monospace" font-size="13" letter-spacing="2">NAVIG8.TECH VERIFIED PATHWAY</text>
  <text x="36" y="102" fill="#F3F4F6" font-family="sans-serif" font-size="25" font-weight="bold">${safeTrack}</text>
  <text x="36" y="140" fill="#EFCD68" font-family="sans-serif" font-size="15">Awarded to: ${safeName}</text>
  <text x="36" y="196" fill="#99A3B6" font-family="monospace" font-size="12">Completed: ${ISSUED_DATE} · Structured Career Roadmap</text>
</svg>`;
}
