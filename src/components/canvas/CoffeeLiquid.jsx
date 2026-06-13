/* eslint-disable no-unused-vars */
import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function CoffeeLiquid({ progress = 0, ...props }) {
  const materialRef = useRef();
  const liquidRef = useRef();
  
  useFrame((state) => {
    if (materialRef.current) {
      // Animate texture/color to simulate pouring/flowing
      materialRef.current.opacity = Math.min(1, progress * 2);
    }
    if (liquidRef.current) {
       // A bit of wave or wobble could be added to liquidRef.current.scale
       liquidRef.current.scale.x = 1 + Math.sin(state.clock.elapsedTime * 10) * 0.1;
       liquidRef.current.scale.z = 1 + Math.cos(state.clock.elapsedTime * 10) * 0.1;
    }
  });

  return (
    <group {...props}>
      <mesh ref={liquidRef} position={[0, -2, 0]}>
        <cylinderGeometry args={[0.2, 0.1, 10, 16]} />
        <meshPhysicalMaterial 
          ref={materialRef}
          color="#3C2A21"
          transmission={0.8}
          opacity={0}
          transparent={true}
          roughness={0.1}
          metalness={0.1}
          thickness={1}
        />
      </mesh>
    </group>
  );
}
