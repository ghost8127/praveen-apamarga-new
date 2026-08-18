python3 -c "
import sys
content = open('src/components/TheResearchSection.tsx').read()
content = content.replace('<polyline points=\"7 10 12 15 17 10\"/>', '<polyline points=\"7 10 12 15 17 10\" />')
content = content.replace('<line x1=\"12\" y1=\"15\" x2=\"12\" y2=\"3\"/>', '<line x1=\"12\" y1=\"15\" x2=\"12\" y2=\"3\" />')
content = content.replace('v-4/>', 'v-4\" />')
open('src/components/TheResearchSection.tsx', 'w').write(content)
"
