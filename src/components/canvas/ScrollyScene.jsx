/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, PerspectiveCamera } from '@react-three/drei';
import { CoffeeBean } from './CoffeeBean';
import { BeanVortex } from './BeanVortex';
import { CoffeeGrounds } from './CoffeeGrounds';
import { CoffeeLiquid } from './CoffeeLiquid';
import { CoffeeCup } from './CoffeeCup';

// In a real implementation, progress would be driven by GSAP ScrollTrigger.
// Here we use an internal timer/state to demonstrate the visual assets reacting to a 'progress' value.
export function ScrollyScene() {
  const [progress, setProgress] = useState(0);

  // Auto-play progress for demo purposes
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        const next = p + 0.005;
        return next > 1 ? 0 : next;
      });
    }, 50);
    return () => clearInterval(interval);
  }, []);

  // Determine what to show based on progress (0 to 1)
  // Section 1: 0.0 - 0.2 (Hero bean)
  // Section 2: 0.2 - 0.4 (Vortex roasting)
  // Section 3: 0.4 - 0.6 (Grounds & Liquid)
  // Section 4: 0.6 - 0.8 (Cup top-down)
  // Section 5: 0.8 - 1.0 (CTA / Cup moves aside)

  let heroOpacity = 1;
  if (progress > 0.15 && progress <= 0.25) heroOpacity = 1 - (progress - 0.15) * 10;
  if (progress > 0.25) heroOpacity = 0;

  const showVortex = progress > 0.15 && progress < 0.45;
  const showGrounds = progress > 0.35 && progress < 0.65;
  const showCup = progress > 0.55;

  let cupPosition = [0, -5, 0];
  let cupScale = 1;
  let cupRotation = [Math.PI / 4, 0, 0]; // Default tilted

  if (progress > 0.55 && progress <= 0.8) {
    // Top-down view
    cupPosition = [0, 0, 0];
    cupRotation = [Math.PI / 2, 0, 0]; // Looking down
  } else if (progress > 0.8) {
    // Move aside for CTA
    const ctaProgress = (progress - 0.8) * 5; // 0 to 1
    cupPosition = [-3 * ctaProgress, 0, 0];
    cupScale = 1 - (0.3 * ctaProgress);
    cupRotation = [Math.PI / 2 - (ctaProgress * Math.PI / 4), ctaProgress * 0.5, 0]; 
  }

  return (
    <Canvas shadows>
      <PerspectiveCamera makeDefault position={[0, 0, 10]} fov={50} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
      <Environment preset="studio" />

      {/* Section 1: The Origin (Hero Bean) */}
      {heroOpacity > 0 && (
        <group scale={heroOpacity}>
          <CoffeeBean roastLevel={progress * 5} scale={2} rotation={[progress * Math.PI * 2, progress * Math.PI, 0]} />
        </group>
      )}

      {/* Section 2: The Craft (Roasting) */}
      {showVortex && (
        <BeanVortex 
          count={100} 
          progress={(progress - 0.15) * 3.33} 
          roastLevel={Math.min(1, (progress - 0.15) * 5)} 
        />
      )}

      {/* Section 3: The Alchemy (Brewing) */}
      {showGrounds && (
        <>
          <CoffeeGrounds count={500} progress={(progress - 0.35) * 3.33} />
          <CoffeeLiquid progress={progress > 0.45 ? (progress - 0.45) * 5 : 0} />
        </>
      )}

      {/* Section 4 & 5: The Experience & CTA */}
      {showCup && (
        <CoffeeCup 
          position={cupPosition} 
          scale={cupScale} 
          rotation={cupRotation} 
        />
      )}
    </Canvas>
  );
}
