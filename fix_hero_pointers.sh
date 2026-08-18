sed -i 's/<div className="relative z-20 flex flex-col items-center max-w-3xl">/<div className="relative z-20 flex flex-col items-center max-w-3xl pointer-events-none">/g' src/components/HeroSection.tsx
sed -i 's/<button/<button style={{ pointerEvents: "auto" }}/g' src/components/HeroSection.tsx
