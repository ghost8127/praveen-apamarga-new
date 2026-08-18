sed -i 's/import { motion, useScroll, useTransform, AnimatePresence }/import { motion, AnimatePresence }/g' src/components/HeroSection.tsx
sed -i '/const { scrollY } = useScroll();/d' src/components/HeroSection.tsx
sed -i '/const textY = useTransform(scrollY, \[0, 1000\], \[0, -350\]);/d' src/components/HeroSection.tsx
sed -i '/const subTextY = useTransform(scrollY, \[0, 1000\], \[0, -500\]);/d' src/components/HeroSection.tsx
sed -i '/const titleLetterSpacing = useTransform(scrollY, \[0, 1000\], \["0em", "0.3em"\]);/d' src/components/HeroSection.tsx
sed -i '/const titleOpacity = useTransform(scrollY, \[0, 800\], \[1, 0.2\]);/d' src/components/HeroSection.tsx
sed -i '/const plantY = useTransform(scrollY, \[0, 1000\], \[0, -200\]);/d' src/components/HeroSection.tsx
sed -i '/const plantScale = useTransform(scrollY, \[0, 1000\], \[1, 1.25\]);/d' src/components/HeroSection.tsx
sed -i '/const annotationsOpacity = useTransform(scrollY, \[0, 300\], \[1, 0\]);/d' src/components/HeroSection.tsx
sed -i '/const glow1Y = useTransform(scrollY, \[0, 1000\], \[0, 350\]);/d' src/components/HeroSection.tsx
sed -i '/const glow2Y = useTransform(scrollY, \[0, 1000\], \[0, -450\]);/d' src/components/HeroSection.tsx
sed -i '/const gridY = useTransform(scrollY, \[0, 1000\], \[0, 150\]);/d' src/components/HeroSection.tsx

sed -i 's/<motion.div style={{ y: glow1Y }}/<div/g' src/components/HeroSection.tsx
sed -i 's/blur-\[120px\]"><\/motion.div>/blur-\[120px\]"><\/div>/g' src/components/HeroSection.tsx
sed -i 's/<motion.div style={{ y: glow2Y }}/<div/g' src/components/HeroSection.tsx
sed -i 's/blur-\[150px\]"><\/motion.div>/blur-\[150px\]"><\/div>/g' src/components/HeroSection.tsx
sed -i 's/<motion.div style={{ y: gridY }}/<div/g' src/components/HeroSection.tsx
sed -i 's/pointer-events-none" \/>/pointer-events-none" \/><\/div>/g' src/components/HeroSection.tsx
sed -i 's/style={{ y: textY }}//g' src/components/HeroSection.tsx
sed -i '/y: textY,/d' src/components/HeroSection.tsx
sed -i '/letterSpacing: titleLetterSpacing,/d' src/components/HeroSection.tsx
sed -i '/opacity: titleOpacity/d' src/components/HeroSection.tsx
sed -i 's/style={{ y: subTextY }}//g' src/components/HeroSection.tsx
sed -i 's/style={{ y: plantY, scale: plantScale }}/style={{}}/g' src/components/HeroSection.tsx
sed -i 's/style={{ opacity: annotationsOpacity }}/style={{}}/g' src/components/HeroSection.tsx
