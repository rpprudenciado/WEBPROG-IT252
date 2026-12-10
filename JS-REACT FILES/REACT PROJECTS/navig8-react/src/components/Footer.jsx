/*
PROGRAM NAME: Footer.jsx
DESCRIPTION: Responsive footer displaying NAVIG8.tech branding and author attribution.
AUTHOR: Prudenciado, Rhona-Mae
DATE COMPILED: DEC. 07, 2026

================================================================================
     DATE                      DESCRIPTION                    PROGRAMMER NAME   
================================================================================
  12/07/2026                     INITIAL                            RMP         
  12/10/2026                 ADDED SOP HEADER                       RMP         
================================================================================
*/

function Footer() {
  return (
    <footer className="mt-auto border-t border-[#B8C4DC] bg-[#EAEAEA] px-5 py-8 dark:border-white/10 dark:bg-[#161925]">
      <div className="mx-auto flex max-w-[1100px] flex-col items-center justify-between gap-2 text-center sm:flex-row sm:text-left">
        <p className="text-base font-bold tracking-tight text-[#1B2333] dark:text-[#F3F4F6]">
          NAVIG<span className="text-[#9A7A1E] dark:text-[#EFCD68]">8</span>
          <span className="font-mono text-sm font-medium text-[#5B6576] dark:text-[#99A3B6]">
            .tech
          </span>
        </p>
        <p className="text-sm font-medium text-[#5B6576] dark:text-[#99A3B6]">
          Rhona-Mae Prudenciado
        </p>
      </div>
    </footer>
  );
}

export default Footer;
