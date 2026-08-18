python3 -c "
import sys
content = open('src/components/BotanicalSvgVisuals.tsx').read()
start = content.find('{ /* <filter id=\"subtleGlow\"')
end = content.find('</filter> */ }', start)
if start != -1 and end != -1:
    end += len('</filter> */ }')
    content = content[:start] + content[end:]
open('src/components/BotanicalSvgVisuals.tsx', 'w').write(content)
"
