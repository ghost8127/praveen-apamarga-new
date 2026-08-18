sed -i 's/<g className="animate-leaf-left" style={{ transformBox: "fill-box", transformOrigin: '\'bottom center\'' }}>/<g className="animate-leaf-left" style={{ transformOrigin: "250px 480px" }}>/g' src/components/BotanicalSvgVisuals.tsx
sed -i 's/<g className="animate-leaf-right" style={{ transformBox: "fill-box", transformOrigin: '\'bottom center\'' }}>/<g className="animate-leaf-right" style={{ transformOrigin: "250px 480px" }}>/g' src/components/BotanicalSvgVisuals.tsx

sed -i 's/<g className="animate-leaf-left-alt" style={{ transformBox: "fill-box", transformOrigin: '\'bottom center\'' }}>/<g className="animate-leaf-left-alt" style={{ transformOrigin: "250px 400px" }}>/g' src/components/BotanicalSvgVisuals.tsx
sed -i 's/<g className="animate-leaf-right-alt" style={{ transformBox: "fill-box", transformOrigin: '\'bottom center\'' }}>/<g className="animate-leaf-right-alt" style={{ transformOrigin: "250px 400px" }}>/g' src/components/BotanicalSvgVisuals.tsx

# Wait, lines 180 and 184 are Pair 3, which needs 310px. My regex might replace globally and get them wrong.
