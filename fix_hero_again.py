import re

content = open('src/components/HeroSection.tsx').read()
content = re.sub(
    r'<div\s*className="text-\[9px\].*?opacity-90"\s*>', 
    r'<FadeIn delay={200} className="text-[9px] sm:text-[10px] font-mono font-medium text-[#7aa389] tracking-[0.3em] uppercase mb-2 sm:mb-3 opacity-90">',
    content, flags=re.DOTALL
)

content = re.sub(
    r'<div\s*className="mt-3 sm:mt-4"\s*>', 
    r'<FadeIn delay={800} className="mt-3 sm:mt-4">',
    content, flags=re.DOTALL
)

open('src/components/HeroSection.tsx', 'w').write(content)
