import re
content = open('src/components/TheResearchSection.tsx').read()

# Remove activeDoc state logic completely
content = re.sub(r'const \[activeDoc, setActiveDoc\].*?\[activeDoc\]\);\n\n  const activeContent.*?;', '', content, flags=re.DOTALL)

# Add file paths to RESEARCH_DOCS
content = content.replace('id: \'abstract\',', 'id: \'abstract\',\n    fileUrl: \'/Apamarga_Abstract.pdf\',')
content = content.replace('id: \'full-paper\',', 'id: \'full-paper\',\n    fileUrl: \'/Apamarga_Full_Paper.pdf\',')
content = content.replace('id: \'poster\',', 'id: \'poster\',\n    fileUrl: \'/Apamarga_Poster.pdf\',')

# Replace the button with a download link
new_button = '''<a 
                  href={doc.fileUrl}
                  download
                  className="inline-flex items-center text-xs font-mono font-bold text-[#d4a359] hover:text-white transition-colors tracking-widest uppercase cursor-pointer"
                >
                  DOWNLOAD {doc.title} <span className="ml-2">↓</span>
                </a>'''

content = re.sub(r'<button \n                  onClick=\{.*?\}\n                  className="inline-flex items-center.*?>\n                  READ \{doc\.title\} <span className="ml-2">→</span>\n                </button>', new_button, content, flags=re.DOTALL)

# Remove the whole Modal AnimatePresence block
content = re.sub(r'<AnimatePresence>\n        \{activeDoc.*?</AnimatePresence>', '', content, flags=re.DOTALL)
open('src/components/TheResearchSection.tsx', 'w').write(content)
