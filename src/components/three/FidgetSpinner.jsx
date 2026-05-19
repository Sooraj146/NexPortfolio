import { useRef, useMemo, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Float, Environment, MeshTransmissionMaterial } from '@react-three/drei';
import * as THREE from 'three';

export default function FidgetSpinner({ speed = 1 }) {
  const spinnerRef = useRef();
  const armsRef = useRef();
  const groupRef = useRef();
  const { viewport } = useThree();

  // Interaction State
  const isDragging = useRef(false);
  const targetRotation = useRef(new THREE.Euler(Math.PI / 6, Math.PI / 8, 0));
  const currentRotation = useRef(new THREE.Euler(Math.PI / 6, Math.PI / 8, 0));
  const lastMousePos = useRef({ x: 0, y: 0 });

  // Create the spinner geometry from primitives
  const parts = useMemo(() => {
    const core = new THREE.CylinderGeometry(0.5, 0.5, 0.4, 32);
    const arm = new THREE.CylinderGeometry(0.4, 0.4, 0.3, 32);
    const weight = new THREE.CylinderGeometry(0.28, 0.28, 0.32, 32);
    const connector = new THREE.BoxGeometry(0.8, 0.15, 0.4);
    return { core, arm, weight, connector };
  }, []);

  // Handle Global Mouse Events for Dragging
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isDragging.current) return;
      const deltaX = e.clientX - lastMousePos.current.x;
      const deltaY = e.clientY - lastMousePos.current.y;
      const sensitivity = 0.005;
      targetRotation.current.y += deltaX * sensitivity;
      targetRotation.current.x += deltaY * sensitivity;
      lastMousePos.current = { x: e.clientX, y: e.clientY };
    };
    const handleMouseUp = () => {
      isDragging.current = false;
      document.body.style.cursor = 'default';
    };
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  const onPointerDown = (e) => {
    e.stopPropagation();
    isDragging.current = true;
    lastMousePos.current = { x: e.clientX, y: e.clientY };
    document.body.style.cursor = 'grabbing';
  };

  useFrame((state, delta) => {
    // 1. Rotate Outer Arms with perfectly constant speed (Time-based)
    if (armsRef.current) {
      armsRef.current.rotation.y += (3.0 * speed) * delta;
    }
    
    // 2. Smoothly Lerp Interaction Rotation
    if (groupRef.current) {
      currentRotation.current.x = THREE.MathUtils.lerp(currentRotation.current.x, targetRotation.current.x, 0.1);
      currentRotation.current.y = THREE.MathUtils.lerp(currentRotation.current.y, targetRotation.current.y, 0.1);
      groupRef.current.rotation.copy(currentRotation.current);
    }

    // 3. Responsive Positioning & Scaling
    if (spinnerRef.current) {
      const xOffset = viewport.width > 8 ? (viewport.width * 0.16) : 0;
      const yOffset = viewport.width < 8 ? -1 : 0;
      spinnerRef.current.position.x = xOffset;
      spinnerRef.current.position.y = yOffset;
      
      const baseScale = viewport.width > 8 ? 1.2 : 1.8;
      spinnerRef.current.scale.setScalar(baseScale);
    }
  });

  return (
    <group 
      ref={spinnerRef}
      onPointerDown={onPointerDown}
      onPointerOver={() => { document.body.style.cursor = 'grab'; }}
      onPointerOut={() => { if (!isDragging.current) document.body.style.cursor = 'default'; }}
    >
      <Float speed={1} rotationIntensity={0.02} floatIntensity={0.3}>
        <group ref={groupRef}>
          {/* Center Bearing - Dark Blue & Black Mix */}
          <group>
            <mesh geometry={parts.core}>
              <meshStandardMaterial color="#050505" metalness={0.9} roughness={0.1} />
            </mesh>
            <mesh geometry={parts.core} scale={[0.8, 1.1, 0.8]}>
              <meshStandardMaterial 
                color="#0a0e27" 
                metalness={1} 
                roughness={0.05} 
                emissive="#0066ff" 
                emissiveIntensity={0.2} 
              />
            </mesh>
          </group>

          {/* Rotating Outer Portions */}
          <group ref={armsRef}>
            {[0, 1, 2].map((i) => {
              const angle = (i * Math.PI * 2) / 3;
              const x = Math.sin(angle) * 1.1;
              const z = Math.cos(angle) * 1.1;
              
              return (
                <group key={i}>
                  {/* Connecting piece - Deep Blue Glass */}
                  <mesh 
                    position={[x/2, 0, z/2]} 
                    rotation={[0, -angle, 0]}
                    geometry={parts.connector}
                  >
                     <MeshTransmissionMaterial 
                        thickness={0.1} chromaticAberration={0.1} color="#0066ff"
                        transmission={0.9} roughness={0.1}
                     />
                  </mesh>

                  {/* Arm Outer Body - Rich Blue Cyber Glass */}
                  <mesh position={[x, 0, z]} geometry={parts.arm}>
                    <MeshTransmissionMaterial 
                      thickness={0.3} chromaticAberration={0.2} anisotropy={0.1}
                      distortion={0.1} distortionScale={0.2}
                      color="#0066ff" attenuationDistance={1} transmission={0.9} roughness={0.1}
                    />
                  </mesh>

                  {/* End Weights - Light Blue & Violet Mix (Themed Cores) */}
                  <mesh position={[x, 0, z]} scale={[0.8, 0.8, 0.8]} geometry={parts.weight}>
                    <meshStandardMaterial 
                      color="#00f0ff" 
                      emissive="#a855f7" 
                      emissiveIntensity={4} 
                      metalness={0.5}
                      roughness={0.1}
                    />
                  </mesh>
                  
                  {/* Digital Ring Detail - Light Blue */}
                  <mesh position={[x, 0.18, z]} rotation={[Math.PI/2, 0, 0]}>
                    <ringGeometry args={[0.2, 0.25, 32]} />
                    <meshBasicMaterial color="#00f0ff" transparent opacity={0.8} />
                  </mesh>
                </group>
              );
            })}
          </group>
        </group>

        {/* Themed Lights - Violet & Cyan */}
        <pointLight position={[0, 0, 0]} intensity={6} color="#a855f7" distance={6} />
        <pointLight position={[2, 2, 2]} intensity={4} color="#00f0ff" distance={10} />
      </Float>

      <Environment preset="night" />
    </group>
  );
}
