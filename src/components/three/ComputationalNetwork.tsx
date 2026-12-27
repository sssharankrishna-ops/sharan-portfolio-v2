"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function createSeededRandom(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

interface NetworkSceneProps {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}

function NetworkScene({ pointerRef }: NetworkSceneProps) {
  const rootRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Group>(null);
  const ringBRef = useRef<THREE.Group>(null);
  const ringCRef = useRef<THREE.Group>(null);
  const satellitesRef = useRef<THREE.Group>(null);

  const { nodePositions, edgePositions, dustPositions, satelliteCoords } = useMemo(() => {
    const rand = createSeededRandom(42026);
    const nodeCount = 54;
    const pts: THREE.Vector3[] = [];
    const positions = new Float32Array(nodeCount * 3);

    // Fibonacci-ish shell with subtle radial variation for engineered symmetry
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i + (rand() - 0.5) * 0.28;
      const r = 2.05 + (rand() - 0.5) * 0.85;
      const x = Math.cos(theta) * radiusAtY * r;
      const z = Math.sin(theta) * radiusAtY * r;
      const py = y * r * 0.88;
      const v = new THREE.Vector3(x, py, z);
      pts.push(v);
      positions[i * 3] = x;
      positions[i * 3 + 1] = py;
      positions[i * 3 + 2] = z;
    }

    const edgeArr: number[] = [];
    const maxDist = 1.48;
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        const d = pts[i].distanceTo(pts[j]);
        if (d < maxDist) {
          edgeArr.push(
            pts[i].x,
            pts[i].y,
            pts[i].z,
            pts[j].x,
            pts[j].y,
            pts[j].z
          );
        }
      }
      // Sparse radial tethers to core
      if (i % 5 === 0) {
        edgeArr.push(pts[i].x * 0.42, pts[i].y * 0.42, pts[i].z * 0.42, pts[i].x, pts[i].y, pts[i].z);
      }
    }

    // Outer computational dust field
    const dustCount = 260;
    const dust = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      const u = rand();
      const v = rand();
      const theta = u * 2 * Math.PI;
      const phi = Math.acos(2 * v - 1);
      const radius = 3.2 + rand() * 3.4;
      dust[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      dust[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.72;
      dust[i * 3 + 2] = radius * Math.cos(phi);
    }

    // Orbital telemetry markers
    const sats: { pos: [number, number, number]; scale: number; cyan: boolean }[] = [
      { pos: [2.75, 0, 0], scale: 0.065, cyan: true },
      { pos: [-2.75, 0, 0], scale: 0.045, cyan: false },
      { pos: [0, 3.25, 0], scale: 0.055, cyan: true },
      { pos: [2.25, 1.35, -1.2], scale: 0.04, cyan: false },
      { pos: [-2.3, -1.2, 1.4], scale: 0.05, cyan: true },
    ];

    return {
      nodePositions: positions,
      edgePositions: new Float32Array(edgeArr),
      dustPositions: dust,
      satelliteCoords: sats,
    };
  }, []);

  const nodeGeom = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(nodePositions, 3));
    return g;
  }, [nodePositions]);

  const edgeGeom = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(edgePositions, 3));
    return g;
  }, [edgePositions]);

  const dustGeom = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(dustPositions, 3));
    return g;
  }, [dustPositions]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    if (rootRef.current) {
      const targetRotY = pointerRef.current.x * 0.36 + t * 0.055;
      const targetRotX = pointerRef.current.y * 0.22 + Math.sin(t * 0.25) * 0.06;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetRotY,
        dt * 2.2
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        targetRotX,
        dt * 2.2
      );
    }

    if (coreRef.current) {
      coreRef.current.rotation.y -= dt * 0.16;
      coreRef.current.rotation.z += dt * 0.09;
      const pulse = 1 + Math.sin(t * 1.4) * 0.025;
      coreRef.current.scale.setScalar(pulse);
    }

    if (ringARef.current) {
      ringARef.current.rotation.z += dt * 0.11;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.x -= dt * 0.08;
      ringBRef.current.rotation.z += dt * 0.05;
    }
    if (ringCRef.current) {
      ringCRef.current.rotation.y += dt * 0.06;
    }
    if (satellitesRef.current) {
      satellitesRef.current.rotation.y += dt * 0.09;
    }
  });

  return (
    <>
      <ambientLight intensity={0.45} color="#E8E5DF" />
      <pointLight position={[4, 3, 5]} intensity={1.6} color="#B6A58A" distance={15} />
      <pointLight position={[-4, -2, -3]} intensity={0.95} color="#87939B" distance={12} />

      <group ref={rootRef} position={[0, 0.05, 0]}>
        {/* Central layered architectural intelligence lattice */}
        <group ref={coreRef}>
          <mesh>
            <icosahedronGeometry args={[0.92, 1]} />
            <meshBasicMaterial
              color="#B6A58A"
              wireframe
              transparent
              opacity={0.34}
            />
          </mesh>
          <mesh rotation={[Math.PI / 4, Math.PI / 4, 0]}>
            <octahedronGeometry args={[0.56, 0]} />
            <meshStandardMaterial
              color="#25282A"
              emissive="#B6A58A"
              emissiveIntensity={0.28}
              metalness={0.82}
              roughness={0.28}
              transparent
              opacity={0.92}
            />
          </mesh>
          <mesh>
            <icosahedronGeometry args={[0.24, 0]} />
            <meshBasicMaterial color="#E8E5DF" transparent opacity={0.92} />
          </mesh>
        </group>

        {/* Connected computational graph */}
        <lineSegments geometry={edgeGeom}>
          <lineBasicMaterial color="#87939B" transparent opacity={0.22} />
        </lineSegments>
        <points geometry={nodeGeom}>
          <pointsMaterial
            color="#B6A58A"
            size={0.052}
            transparent
            opacity={0.88}
            sizeAttenuation
            depthWrite={false}
          />
        </points>

        {/* Inclined orbital rings */}
        <group ref={ringARef} rotation={[1.18, 0.25, 0]}>
          <mesh>
            <torusGeometry args={[2.75, 0.007, 12, 128]} />
            <meshBasicMaterial color="#B6A58A" transparent opacity={0.32} />
          </mesh>
          <mesh position={[2.75, 0, 0]}>
            <octahedronGeometry args={[0.06, 0]} />
            <meshBasicMaterial color="#B6A58A" />
          </mesh>
        </group>

        <group ref={ringBRef} rotation={[0.58, -0.9, 0.3]}>
          <mesh>
            <torusGeometry args={[3.15, 0.006, 12, 128]} />
            <meshBasicMaterial color="#87939B" transparent opacity={0.24} />
          </mesh>
          <mesh position={[-3.15, 0, 0]}>
            <boxGeometry args={[0.07, 0.07, 0.07]} />
            <meshBasicMaterial color="#E8E5DF" />
          </mesh>
        </group>

        <group ref={ringCRef} rotation={[-0.82, 0.45, 0.6]}>
          <mesh>
            <torusGeometry args={[1.65, 0.006, 12, 96]} />
            <meshBasicMaterial color="#E8E5DF" transparent opacity={0.18} />
          </mesh>
        </group>

        {/* Floating telemetry markers */}
        <group ref={satellitesRef}>
          {satelliteCoords.map((sat, i) => (
            <mesh key={i} position={sat.pos}>
              <octahedronGeometry args={[sat.scale, 0]} />
              <meshBasicMaterial
                color={sat.cyan ? "#B6A58A" : "#87939B"}
                transparent
                opacity={sat.cyan ? 0.88 : 0.62}
              />
            </mesh>
          ))}
        </group>

        {/* Ambient depth dust */}
        <points geometry={dustGeom}>
          <pointsMaterial
            color="#87939B"
            size={0.023}
            transparent
            opacity={0.36}
            sizeAttenuation
            depthWrite={false}
          />
        </points>
      </group>
    </>
  );
}

interface ComputationalNetworkProps {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}

export default function ComputationalNetwork({ pointerRef }: ComputationalNetworkProps) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.15, 6.8], fov: 44 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      style={{ background: "transparent" }}
      aria-hidden="true"
    >
      <NetworkScene pointerRef={pointerRef} />
    </Canvas>
  );
}
