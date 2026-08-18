sed -i 's/<filter id="subtleGlow"/<!-- <filter id="subtleGlow"/g' src/components/BotanicalSvgVisuals.tsx
sed -i 's/<\/filter>/<\/filter> -->/g' src/components/BotanicalSvgVisuals.tsx
sed -i 's/filter={isSelected('\''inflorescence'\'') ? "url(#activeGlow)" : "url(#subtleGlow)"}//g' src/components/BotanicalSvgVisuals.tsx
sed -i 's/filter={isSelected('\''leaf'\'') ? "url(#activeGlow)" : "url(#subtleGlow)"}//g' src/components/BotanicalSvgVisuals.tsx
sed -i 's/filter={isSelected('\''stem'\'') ? "url(#activeGlow)" : "url(#subtleGlow)"}//g' src/components/BotanicalSvgVisuals.tsx
sed -i 's/filter={isSelected('\''root'\'') ? "url(#activeGlow)" : "url(#subtleGlow)"}//g' src/components/BotanicalSvgVisuals.tsx
