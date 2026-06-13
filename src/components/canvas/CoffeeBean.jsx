/* eslint-disable no-unused-vars */
import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function CoffeeBean({ roastLevel = 0, ...props }) {
  const meshRef = useRef();
  const materialRef = useRef();
  
  // roastLevel 0 = green (raw), 1 = dark brown (roasted)
  const rawColor = new THREE.Color('#8F9E7D'); // Greenish
  const roastedColor = new THREE.Color('#3C2A21'); // Deep espresso brown
  
  useFrame(() => {
    if (materialRef.current) {
      materialRef.current.color.lerpColors(rawColor, roastedColor, roastLevel);
    }
  });

  return (
    <group {...props}>
      <mesh ref={meshRef} scale={[0.8, 1.2, 0.6]} castShadow receiveShadow>
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial 
          ref={materialRef}
          roughness={0.4}
          metalness={0.1}
        />
      </mesh>
      {/* The crease of the coffee bean */}
      <mesh position={[0, 0, 0.55]} scale={[0.1, 1.1, 0.2]}>
        <boxGeometry />
        <meshStandardMaterial color="#1a120e" roughness={0.9} />
      </mesh>
    </group>
  );
}
