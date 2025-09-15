import React, { useRef, useMemo, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Environment, Float, Text, Html, useTexture } from '@react-three/drei';
import * as THREE from 'three';

// Tech Circuit Board
function CircuitBoard() {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.1;
      meshRef.current.material.emissiveIntensity = hovered ? 0.5 : 0.2;
    }
  });

  const geometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.lineTo(2, 0);
    shape.lineTo(2, 1);
    shape.lineTo(1, 1);
    shape.lineTo(1, 2);
    shape.lineTo(0, 2);
    shape.lineTo(0, 0);
    return new THREE.ExtrudeGeometry(shape, { depth: 0.1 });
  }, []);

  return (
    <mesh 
      ref={meshRef} 
      position={[0, 0, -3]}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <primitive object={geometry} />
      <meshStandardMaterial 
        color="#00ff88" 
        metalness={0.9} 
        roughness={0.1}
        emissive="#00ff88"
        emissiveIntensity={0.2}
      />
    </mesh>
  );
}

// Holographic Display
function HolographicDisplay() {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime) * 0.1;
      meshRef.current.material.opacity = 0.3 + Math.sin(state.clock.elapsedTime * 2) * 0.1;
    }
  });

  return (
    <mesh 
      ref={meshRef} 
      position={[3, 1, -2]}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <planeGeometry args={[3, 2]} />
      <meshStandardMaterial 
        color="#00aaff" 
        transparent
        opacity={0.3}
        side={THREE.DoubleSide}
      />
      <Html distanceFactor={10} position={[0, 0, 0.01]}>
        <div className="text-white text-sm font-mono">
          <div className="bg-black/50 p-2 rounded">
            <div className="text-green-400">TASKFLOW v2.0</div>
            <div className="text-blue-400">Status: ONLINE</div>
            <div className="text-yellow-400">Users: 1,247</div>
          </div>
        </div>
      </Html>
    </mesh>
  );
}

// Floating Tech Shapes
function TechShape({ position, color, shape = 'box', techType = 'circuit' }) {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime + position[0]) * 0.2;
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime + position[1]) * 0.2;
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + position[0]) * 0.3;
      
      if (hovered) {
        meshRef.current.scale.setScalar(1.1);
      } else {
        meshRef.current.scale.setScalar(1);
      }
    }
  });

  const geometry = useMemo(() => {
    switch (shape) {
      case 'sphere':
        return new THREE.SphereGeometry(0.8, 32, 32);
      case 'torus':
        return new THREE.TorusGeometry(0.8, 0.3, 16, 100);
      case 'octahedron':
        return new THREE.OctahedronGeometry(0.8);
      case 'dodecahedron':
        return new THREE.DodecahedronGeometry(0.8);
      default:
        return new THREE.BoxGeometry(0.8, 0.8, 0.8);
    }
  }, [shape]);

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
      <mesh 
        ref={meshRef} 
        position={position}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <primitive object={geometry} />
        <meshStandardMaterial 
          color={color} 
          metalness={0.9} 
          roughness={0.1}
          transparent
          opacity={0.7}
          emissive={hovered ? color : '#000000'}
          emissiveIntensity={hovered ? 0.3 : 0}
        />
      </mesh>
    </Float>
  );
}

// Advanced Particle System
function TechParticleField() {
  const pointsRef = useRef();
  const particleCount = 2000;
  
  const particles = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);
    
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 60;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 60;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 60;
      
      // Tech colors
      const colorChoice = Math.random();
      if (colorChoice < 0.3) {
        colors[i * 3] = 0; colors[i * 3 + 1] = 1; colors[i * 3 + 2] = 0.5; // Green
      } else if (colorChoice < 0.6) {
        colors[i * 3] = 0; colors[i * 3 + 1] = 0.7; colors[i * 3 + 2] = 1; // Blue
      } else {
        colors[i * 3] = 1; colors[i * 3 + 1] = 0.3; colors[i * 3 + 2] = 0.8; // Purple
      }
      
      sizes[i] = Math.random() * 0.05 + 0.01;
    }
    return { positions, colors, sizes };
  }, []);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.02;
      pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.05) * 0.05;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={particles.positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={particleCount}
          array={particles.colors}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-size"
          count={particleCount}
          array={particles.sizes}
          itemSize={1}
        />
      </bufferGeometry>
      <pointsMaterial 
        size={0.03} 
        transparent 
        opacity={0.8}
        sizeAttenuation
        vertexColors
      />
    </points>
  );
}

// Data Stream Lines
function DataStreams() {
  const groupRef = useRef();
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.children.forEach((line, index) => {
        line.material.opacity = 0.3 + Math.sin(state.clock.elapsedTime * 2 + index) * 0.2;
      });
    }
  });

  const lines = useMemo(() => {
    const lineCount = 20;
    const lines = [];
    
    for (let i = 0; i < lineCount; i++) {
      const points = [];
      for (let j = 0; j < 10; j++) {
        points.push(new THREE.Vector3(
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 20
        ));
      }
      lines.push(points);
    }
    return lines;
  }, []);

  return (
    <group ref={groupRef}>
      {lines.map((points, index) => (
        <line key={index}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={points.length}
              array={new Float32Array(points.flatMap(p => [p.x, p.y, p.z]))}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial 
            color="#00ff88" 
            transparent 
            opacity={0.3}
          />
        </line>
      ))}
    </group>
  );
}

// Main 3D Scene Component
export default function ThreeScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 12], fov: 60 }}
      style={{ background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #16213e 100%)' }}
    >
      {/* Advanced Lighting */}
      <ambientLight intensity={0.2} />
      <directionalLight position={[10, 10, 5]} intensity={1.5} color="#ffffff" />
      <pointLight position={[-10, -10, -5]} color="#00ff88" intensity={0.8} />
      <pointLight position={[10, -10, -5]} color="#0088ff" intensity={0.6} />
      <spotLight position={[0, 10, 5]} angle={0.3} penumbra={1} intensity={1} color="#ffffff" />
      
      {/* Environment */}
      <Environment preset="night" />
      
      {/* Tech Elements */}
      <CircuitBoard />
      <HolographicDisplay />
      
      {/* Floating Tech Shapes */}
      <TechShape position={[-4, 2, -2]} color="#00ff88" shape="dodecahedron" />
      <TechShape position={[4, -1, -3]} color="#0088ff" shape="torus" />
      <TechShape position={[-3, -2, -1]} color="#ff0088" shape="octahedron" />
      <TechShape position={[3, 3, -4]} color="#ffff00" shape="box" />
      <TechShape position={[0, -3, -2]} color="#ff8800" shape="sphere" />
      <TechShape position={[-2, 0, -3]} color="#8800ff" shape="dodecahedron" />
      <TechShape position={[2, 1, -2]} color="#00ffff" shape="torus" />
      
      {/* Data Streams */}
      <DataStreams />
      
      {/* Advanced Particle Field */}
      <TechParticleField />
      
      {/* 3D Text */}
      <Text
        position={[0, 4, -1]}
        fontSize={1.5}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        font="/fonts/helvetiker_regular.typeface.json"
      >
        TASKFLOW
      </Text>
      
      {/* Controls */}
      <OrbitControls 
        enableZoom={true} 
        enablePan={true}
        autoRotate
        autoRotateSpeed={0.3}
        maxPolarAngle={Math.PI / 1.8}
        minPolarAngle={Math.PI / 3}
        maxDistance={20}
        minDistance={5}
      />
    </Canvas>
  );
}
