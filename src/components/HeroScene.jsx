import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";

function OrbitalCore() {
  const core = useRef(null);
  const motionEnabled = useRef(true);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => {
      motionEnabled.current = !preference.matches;
    };

    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  useFrame((state, delta) => {
    if (!core.current || !motionEnabled.current) return;
    core.current.rotation.y += delta * (0.12 + state.pointer.x * 0.08);
    core.current.rotation.x += delta * (0.06 - state.pointer.y * 0.05);
  });

  return (
    <group ref={core}>
      <mesh>
        <icosahedronGeometry args={[1.04, 5]} />
        <meshPhysicalMaterial
          color="#7bd6b8"
          metalness={0.55}
          roughness={0.2}
          clearcoat={1}
          clearcoatRoughness={0.16}
        />
      </mesh>
      <mesh scale={1.025}>
        <icosahedronGeometry args={[1.04, 2]} />
        <meshBasicMaterial color="#ddfff4" wireframe transparent opacity={0.16} />
      </mesh>
      <mesh rotation={[0.8, 0.35, 0.2]}>
        <torusGeometry args={[1.55, 0.012, 12, 180]} />
        <meshBasicMaterial color="#8bdac1" transparent opacity={0.8} />
      </mesh>
      <mesh rotation={[1.15, -0.5, -0.5]}>
        <torusGeometry args={[1.78, 0.008, 12, 180]} />
        <meshBasicMaterial color="#a8b9fa" transparent opacity={0.72} />
      </mesh>
      <mesh position={[1.52, 0.3, 0.1]}>
        <icosahedronGeometry args={[0.12, 1]} />
        <meshStandardMaterial color="#f2c982" metalness={0.45} roughness={0.28} />
      </mesh>
      <mesh position={[-1.34, -0.68, 0.2]}>
        <dodecahedronGeometry args={[0.1, 0]} />
        <meshStandardMaterial color="#d9a8f3" metalness={0.35} roughness={0.3} />
      </mesh>
    </group>
  );
}

function StarField() {
  const positions = useMemo(() => {
    const points = new Float32Array(180);
    for (let i = 0; i < points.length; i += 3) {
      const index = i / 3;
      points[i] = Math.sin(index * 127.1) * 2.8;
      points[i + 1] = Math.sin(index * 311.7) * 2.8;
      points[i + 2] = Math.cos(index * 74.7) * 1.8 - 0.8;
    }
    return points;
  }, []);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#c9e9dc"
        size={0.022}
        sizeAttenuation
        transparent
        opacity={0.62}
        depthWrite={false}
      />
    </points>
  );
}

export function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 38 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true }}
      fallback={<span>3D preview is not available in this browser.</span>}
    >
      <ambientLight intensity={1.5} />
      <pointLight position={[3, 3, 4]} intensity={28} color="#ddfff2" />
      <pointLight position={[-3, -2, 2]} intensity={12} color="#9bb0ff" />
      <StarField />
      <OrbitalCore />
    </Canvas>
  );
}
