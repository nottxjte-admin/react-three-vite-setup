/* eslint-disable react-hooks/purity, no-unused-vars */
import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { CoffeeBean } from './CoffeeBean';

export function BeanVortex({ count = 200, progress = 0, roastLevel = 0, ...props }) {
  const groupRef = useRef();
  
  // We'll use a group of CoffeeBeans for simplicity in the prototype. 
  // For production with thousands, InstancedMesh is better, but since CoffeeBean has multiple parts (body+crease),
  // we'll use a controlled group to keep the multi-part appearance, or just do simple meshes.
  
  const beans = useMemo(() => {
    return new Array(count).fill().map((_, i) => {
      const radius = 2 + Math.random() * 5;
      const angle = (i / count) * Math.PI * 2 * 10; // multiple spirals
      const y = (Math.random() - 0.5) * 10;
      return {
        id: i,
        position: [Math.cos(angle) * radius, y, Math.sin(angle) * radius],
        rotation: [Math.random() * Math.PI, Math.random() * Math.PI, 0],
        scale: 0.2 + Math.random() * 0.2,
        baseAngle: angle,
        radius,
      };
    });
  }, [count]);

  useFrame((state) => {
    if (groupRef.current) {
      // Swirl based on progress and time
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.2 + progress * Math.PI * 4;
    }
  });

  return (
    <group ref={groupRef} {...props}>
      {beans.map((bean) => (
        <group 
          key={bean.id} 
          position={bean.position} 
          rotation={bean.rotation} 
          scale={bean.scale}
        >
          <CoffeeBean roastLevel={roastLevel} />
        </group>
      ))}
    </group>
  );
}
