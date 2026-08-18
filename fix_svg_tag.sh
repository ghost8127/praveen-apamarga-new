python3 -c "
import sys
content = open('src/components/BotanicalSvgVisuals.tsx').read()
content = content.replace('</linearGradient>\n      </defs>', '</linearGradient>')
open('src/components/BotanicalSvgVisuals.tsx', 'w').write(content)
"
