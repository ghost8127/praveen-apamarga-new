sed -i 's/<div className="text-\[9px\] sm:text-\[10px\]/<motion.div className="text-[9px] sm:text-[10px]/g' src/components/HeroSection.tsx
sed -i 's/mb-2 sm:mb-3 opacity-90">/mb-2 sm:mb-3 opacity-90"><\/motion.div>/g' src/components/HeroSection.tsx # Wait, this might close early. 

sed -i 's/<h1/<motion.h1/g' src/components/HeroSection.tsx
sed -i 's/<\/h1>/<\/motion.h1>/g' src/components/HeroSection.tsx

sed -i 's/<div className="pt-2 sm:pt-4 text-lg sm:text-2xl md:text-3xl/<motion.div className="pt-2 sm:pt-4 text-lg sm:text-2xl md:text-3xl/g' src/components/HeroSection.tsx

sed -i 's/<div className="mt-3 sm:mt-4">/<motion.div className="mt-3 sm:mt-4">/g' src/components/HeroSection.tsx

sed -i 's/<div className="relative w-full h-\[40vh\] min-h-\[300px\] sm:h-full max-w-\[340px\] sm:max-w-\[460px\] mx-auto flex justify-center items-center"/<motion.div className="relative w-full h-[40vh] min-h-[300px] sm:h-full max-w-[340px] sm:max-w-[460px] mx-auto flex justify-center items-center"/g' src/components/HeroSection.tsx

sed -i 's/<div className={`absolute inset-0 pointer-events-none transition-opacity duration-1000/<motion.div className={`absolute inset-0 pointer-events-none transition-opacity duration-1000/g' src/components/HeroSection.tsx

sed -i 's/<div className="fixed inset-x-4 bottom-20 sm:bottom-24/<motion.div className="fixed inset-x-4 bottom-20 sm:bottom-24/g' src/components/HeroSection.tsx
