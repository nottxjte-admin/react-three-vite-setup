/* eslint-disable react-hooks/purity, no-unused-vars */
import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function CoffeeGrounds({ count = 1000, progress = 0, ...props }) {
  const meshRef = useRef();
  const dummy = new THREE.Object3D();

  const particles = useMemo(() => {
    return new Array(count).fill().map(() => ({
      position: [
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 10
      ],
      speed: 0.5 + Math.random() * 2,
    }));
  }, [count]);

  useFrame((state) => {
    if (!meshRef.current) return;
    
    // Animate falling grounds
    particles.forEach((particle, i) => {
      // Fall down
      let y = particle.position[1] - (state.clock.elapsedTime * particle.speed + progress * 20);
      // Wrap around for continuous falling effect
      y = ((y + 10) % 20) - 10; 
      
      dummy.position.set(particle.position[0], y, particle.position[2]);
      dummy.rotation.set(particle.speed, particle.speed, particle.speed);
      dummy.scale.setScalar(0.05 + Math.random() * 0.05);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[null, null, count]} {...props}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#2B1A10" roughness={0.9} />
    </instancedMesh>
  );
}
