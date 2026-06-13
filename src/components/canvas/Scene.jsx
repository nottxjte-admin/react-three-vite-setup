 
import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Box } from '@react-three/drei'

function RotatingBox(props) {
  const meshRef = useRef()
  
  useFrame((state, delta) => {
    meshRef.current.rotation.x += delta
    meshRef.current.rotation.y += delta
  })

  return (
    <Box ref={meshRef} {...props}>
      <meshStandardMaterial color={props.color || 'hotpink'} />
    </Box>
  )
}

export function Scene() {
  return (
    <Canvas camera={{ position: [0, 0, 5] }}>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <RotatingBox position={[-1.2, 0, 0]} color="orange" />
      <RotatingBox position={[1.2, 0, 0]} color="cyan" />
      <OrbitControls />
    </Canvas>
  )
}
