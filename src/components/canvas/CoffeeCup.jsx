/* eslint-disable no-unused-vars */
import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Cylinder, Circle } from '@react-three/drei';
import * as THREE from 'three';

export function CoffeeCup({ ...props }) {
  const steamRef = useRef();

  useFrame((state) => {
    if (steamRef.current) {
      steamRef.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.2 + 2;
      steamRef.current.rotation.z = Math.sin(state.clock.elapsedTime) * 0.1;
      steamRef.current.material.opacity = 0.3 + Math.sin(state.clock.elapsedTime * 3) * 0.1;
    }
  });

  return (
    <group {...props}>
      {/* Cup Outer */}
      <Cylinder args={[2, 1.5, 3, 32]} castShadow receiveShadow>
        <meshStandardMaterial color="#F5F5DC" roughness={0.2} metalness={0.1} />
      </Cylinder>
      
      {/* Cup Inner / Hollow (Approximated with a smaller dark cylinder for prototype) */}
      <Cylinder args={[1.8, 1.3, 2.9, 32]} position={[0, 0.1, 0]}>
        <meshStandardMaterial color="#F5F5DC" roughness={0.2} />
      </Cylinder>
      
      {/* Coffee Liquid inside cup */}
      <Circle args={[1.75, 32]} position={[0, 1.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <meshPhysicalMaterial 
          color="#1A0B02" 
          roughness={0.1} 
          metalness={0.8}
          clearcoat={1}
        />
      </Circle>
      
      {/* Steam Placeholder */}
      <mesh ref={steamRef} position={[0, 2, 0]}>
        <planeGeometry args={[2, 3]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.4} depthWrite={false} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}
