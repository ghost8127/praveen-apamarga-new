python3 -c "
import sys
content = open('src/components/HeroSection.tsx').read()

if 'import { FadeIn }' not in content:
    content = content.replace(\"import { motion, AnimatePresence } from 'motion/react';\", \"import { motion, AnimatePresence } from 'motion/react';\nimport { FadeIn } from './FadeIn';\")

content = content.replace('<div className=\"text-[9px] sm:text-[10px] font-mono font-medium text-[#7aa389] tracking-[0.3em] uppercase mb-2 sm:mb-3 opacity-90\">', '<FadeIn delay={200} className=\"text-[9px] sm:text-[10px] font-mono font-medium text-[#7aa389] tracking-[0.3em] uppercase mb-2 sm:mb-3 opacity-90\">')
content = content.replace('SPECIMEN 001 / ACHYRANTHES ASPERA\n          </div>', 'SPECIMEN 001 / ACHYRANTHES ASPERA\n          </FadeIn>')

content = content.replace('<h1 \n            style={{ \n            }}\n            className=\"text-[3.5rem] sm:text-7xl md:text-8xl lg:text-[9.5rem] font-serif leading-[0.85] text-[#f4f7f5] uppercase break-words \"\n          >', '<FadeIn delay={400} as=\"h1\" className=\"text-[3.5rem] sm:text-7xl md:text-8xl lg:text-[9.5rem] font-serif leading-[0.85] text-[#f4f7f5] uppercase break-words \">')
content = content.replace('APAMARGA\n          </h1>', 'APAMARGA\n          </FadeIn>')

content = content.replace('<div \n            \n            className=\"pt-2 sm:pt-4 text-lg sm:text-2xl md:text-3xl font-serif italic text-[#a3c4a8] leading-tight drop-shadow-md tracking-wide\"\n          >', '<FadeIn delay={600} className=\"pt-2 sm:pt-4 text-lg sm:text-2xl md:text-3xl font-serif italic text-[#a3c4a8] leading-tight drop-shadow-md tracking-wide\">')
content = content.replace('Achyranthes aspera L.\n          </div>', 'Achyranthes aspera L.\n          </FadeIn>')

content = content.replace('<div \n            \n            className=\"mt-3 sm:mt-4\"\n          >', '<FadeIn delay={800} className=\"mt-3 sm:mt-4\">')
content = content.replace('DOUBLE TAP ANY PLANT PART TO EXPLORE LIVE SPECIMEN DATA\'\n                }\n              </span>\n            </button>\n          </div>', 'DOUBLE TAP ANY PLANT PART TO EXPLORE LIVE SPECIMEN DATA\'\n                }\n              </span>\n            </button>\n          </FadeIn>')

open('src/components/HeroSection.tsx', 'w').write(content)
"
