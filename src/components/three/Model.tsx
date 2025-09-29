import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

interface ModelProps {
  path: string;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  color?: string;
}

const Model = ({ 
  path, 
  position = [0, 0, 0], 
  rotation = [0, 0, 0],
  scale = 1,
  color = '#ffffff'
}: ModelProps) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const { scene } = useGLTF(path);
  
  // Clone the scene to avoid mutating the cached original
  const model = scene.clone();
  
  // Apply material/color to all meshes in the model
  model.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      child.material = new THREE.MeshStandardMaterial({
        color: new THREE.Color(color),
        metalness: 0.5,
        roughness: 0.2,
      });
    }
  });
  
  useFrame((state, delta) => {
    if (!meshRef.current) return;
    
    // Simple rotation animation
    meshRef.current.rotation.y += delta * 0.2;
  });
  
  return (
    <primitive 
      ref={meshRef}
      object={model} 
      position={position}
      rotation={rotation} 
      scale={[scale, scale, scale]} 
    />
  );
};

export default Model;

useGLTF.preload('/models/laptop.glb');
useGLTF.preload('/models/code.glb');
useGLTF.preload('/models/cube.glb');