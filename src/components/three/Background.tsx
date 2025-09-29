import { useRef, useMemo, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useTheme } from '../../context/ThemeContext';
import * as THREE from 'three';
import { EffectComposer, Bloom } from '@react-three/postprocessing';

interface BackgroundProps {
  section: string;
}

const Background = ({ section }: BackgroundProps) => {
  const { theme } = useTheme();
  const meshRef = useRef<THREE.Points>(null);
  const { mouse, viewport } = useThree();
  
  // Generate particles in a more organized pattern
  const particles = useMemo(() => {
    const temp = [];
    const count = 1000;
    const radius = 10;
    
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);
      temp.push({ x, y, z });
    }
    
    return temp;
  }, []);
  
  const particlesGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particles.length * 3);
    const colors = new Float32Array(particles.length * 3);
    
    const color1 = new THREE.Color(theme === 'dark' ? '#2dd4bf' : '#0ea5e9');
    const color2 = new THREE.Color(theme === 'dark' ? '#8b5cf6' : '#6366f1');
    
    for (let i = 0; i < particles.length; i++) {
      const i3 = i * 3;
      positions[i3] = particles[i].x;
      positions[i3 + 1] = particles[i].y;
      positions[i3 + 2] = particles[i].z;
      
      const mixedColor = color1.clone().lerp(color2, Math.random());
      colors[i3] = mixedColor.r;
      colors[i3 + 1] = mixedColor.g;
      colors[i3 + 2] = mixedColor.b;
    }
    
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    
    return geometry;
  }, [particles, theme]);
  
  const particlesMaterial = useMemo(() => {
    return new THREE.PointsMaterial({
      size: 0.05,
      sizeAttenuation: true,
      vertexColors: true,
      transparent: true,
      opacity: 0.6,
    });
  }, []);
  
  useEffect(() => {
    if (!meshRef.current) return;
    
    let targetRotationSpeed = 0.1;
    
    switch (section) {
      case 'projects':
        targetRotationSpeed = 0.2;
        break;
      case 'skills':
        targetRotationSpeed = 0.3;
        break;
      case 'about':
        targetRotationSpeed = 0.15;
        break;
      case 'contact':
        targetRotationSpeed = 0.1;
        break;
      default:
        targetRotationSpeed = 0.1;
    }
    
    meshRef.current.userData.rotationSpeed = targetRotationSpeed;
  }, [section]);
  
  useFrame((state, delta) => {
    if (!meshRef.current) return;
    
    const rotationSpeed = meshRef.current.userData.rotationSpeed || 0.1;
    
    meshRef.current.rotation.y += delta * rotationSpeed;
    meshRef.current.rotation.x += delta * rotationSpeed * 0.5;
    
    const targetX = mouse.x * viewport.width * 0.02;
    const targetY = mouse.y * viewport.height * 0.02;
    
    meshRef.current.position.x = THREE.MathUtils.lerp(
      meshRef.current.position.x,
      targetX,
      0.05
    );
    meshRef.current.position.y = THREE.MathUtils.lerp(
      meshRef.current.position.y,
      targetY,
      0.05
    );
  });
  
  return (
    <>
      <color attach="background" args={[theme === 'dark' ? '#030712' : '#f8fafc']} />
      
      <points ref={meshRef} geometry={particlesGeometry} material={particlesMaterial} />
      
      <EffectComposer>
        <Bloom 
          intensity={1.5}
          luminanceThreshold={0.1}
          luminanceSmoothing={0.9}
          height={300}
        />
      </EffectComposer>
      
      <ambientLight intensity={0.5} />
    </>
  );
};

export default Background;