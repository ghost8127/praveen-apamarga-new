sed -i 's/<div \n                        className="text-\[9px\] sm:text-\[10px\] font-mono font-medium text-\[#7aa389\] tracking-\[0.3em\] uppercase mb-2 sm:mb-3 opacity-90"          >/<FadeIn delay={200} className="text-[9px] sm:text-[10px] font-mono font-medium text-[#7aa389] tracking-[0.3em] uppercase mb-2 sm:mb-3 opacity-90">/g' src/components/HeroSection.tsx
sed -i 's/<div \n                                                className="mt-3 sm:mt-4"          >/<FadeIn delay={800} className="mt-3 sm:mt-4">/g' src/components/HeroSection.tsx
sed -i 's/<\/motion.h1>/<\/FadeIn>/g' src/components/HeroSection.tsx
sed -i 's/<motion.h1/<FadeIn delay={400} as="h1"/g' src/components/HeroSection.tsx
