"use client";
import { Canvas, useThree } from "@react-three/fiber";
import { useEffect, useMemo } from "react";
import * as THREE from "three";
const trajectory = (t: number) =>
  new THREE.Vector3(
    (t - 0.5) * 6.3,
    Math.sin(t * Math.PI * 2) * 1.05,
    Math.cos(t * Math.PI * 2) * 1.1,
  );
function Sculpture({
  progress,
  pointer,
}: {
  progress: number;
  pointer: [number, number];
}) {
  const { invalidate, viewport } = useThree();
  const flat = THREE.MathUtils.smoothstep(progress, 0.72, 0.96),
    growth = THREE.MathUtils.clamp(progress / 0.56, 0.002, 1),
    width = THREE.MathUtils.smoothstep(progress, 0.17, 0.49),
    volume = THREE.MathUtils.smoothstep(progress, 0.4, 0.68);
  // A closed loft: each successive cross-section records the trajectory in time.
  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry(),
      positions: number[] = [],
      colors: number[] = [],
      indices: number[] = [];
    const N = 160;
    for (let i = 0; i <= N; i++) {
      const t = i / N,
        p = trajectory(t),
        twist = Math.sin(t * 5) * 0.8;
      for (let j = 0; j < 4; j++) {
        const q = j < 2 ? -1 : 1,
          side = j === 0 || j === 3 ? -1 : 1,
          w = 0.012 + width * 0.68 * (1 - volume * 0.65),
          depth = 0.005 + volume * 0.34;
        positions.push(
          THREE.MathUtils.lerp(p.x, (t - 0.5) * 7, flat),
          THREE.MathUtils.lerp(
            p.y + q * w * Math.cos(twist) - side * depth * Math.sin(twist),
            q * 1.96875,
            flat,
          ),
          THREE.MathUtils.lerp(
            p.z + q * w * Math.sin(twist) + side * depth * Math.cos(twist),
            side * 0.008,
            flat,
          ),
        );
        const c = new THREE.Color().setHSL(
          0.53 + t * 0.16,
          0.45,
          0.32 + (side + 1) * 0.055,
        );
        colors.push(c.r, c.g, c.b);
      }
      if (i < N) {
        for (let j = 0; j < 4; j++) {
          const a = i * 4 + j,
            b = i * 4 + ((j + 1) % 4);
          indices.push(a, b, a + 4, b, b + 4, a + 4);
        }
      }
    }
    g.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    g.setIndex(indices);
    g.computeVertexNormals();
    g.setDrawRange(0, Math.max(24, Math.floor(N * growth) * 24));
    return g;
  }, [flat, width, volume, growth]);
  const path = useMemo(
    () =>
      new THREE.BufferGeometry().setFromPoints(
        Array.from({ length: Math.max(2, Math.floor(160 * growth)) }, (_, i) =>
          trajectory(i / 160),
        ),
      ),
    [growth],
  );
  const lineMaterial = useMemo(
    () => new THREE.LineBasicMaterial({ color: "#bcdfeb", transparent: true }),
    [],
  );
  lineMaterial.opacity = 1 - flat;
  const line = useMemo(
    () => new THREE.Line(path, lineMaterial),
    [path, lineMaterial],
  );
  const textures = useMemo(() => {
    const loader = new THREE.TextureLoader();
    return Array.from({ length: 8 }, (_, i) => {
      const texture = loader.load(`/media/kinetic-original/frame-${i + 1}.webp`, () =>
        invalidate(),
      );
      texture.colorSpace = THREE.SRGBColorSpace;
      return texture;
    });
  }, [invalidate]);
  useEffect(() => {
    invalidate();
  }, [progress, pointer, invalidate]);
  useEffect(() => () => geometry.dispose(), [geometry]);
  useEffect(() => () => path.dispose(), [path]);
  useEffect(() => () => lineMaterial.dispose(), [lineMaterial]);
  useEffect(() => () => textures.forEach((t) => t.dispose()), [textures]);
  // Exactly the same 85%-wide 16:9 rectangle used by the final HTML video.
  const fit = (viewport.width * 0.85) / 7,
    scale = THREE.MathUtils.lerp(
      Math.min(0.78, viewport.width / 10),
      fit,
      flat,
    );
  const head = trajectory(growth);
  return (
    <group
      scale={scale}
      rotation={[
        pointer[1] * 0.07 * (1 - flat),
        pointer[0] * 0.1 * (1 - flat),
        0,
      ]}
    >
      <mesh geometry={geometry} visible={progress > 0.15}>
        <meshPhysicalMaterial
          vertexColors
          side={THREE.DoubleSide}
          roughness={0.27}
          metalness={0.55}
          clearcoat={0.7}
        />
      </mesh>
      <primitive object={line} />
      <mesh position={head} visible={progress < 0.3}>
        <sphereGeometry args={[0.038, 12, 8]} />
        <meshBasicMaterial color="#d7f5ff" />
      </mesh>
      {Array.from({ length: 32 }, (_, i) => {
        const texture = textures[Math.min(7, Math.floor(i / 4))],
          t = 0.04 + i * 0.0297,
          p = trajectory(t),
          reveal = THREE.MathUtils.smoothstep(
            progress,
            0.43 + i * 0.0065,
            0.49 + i * 0.0065,
          );
        return (
          <mesh
            key={i}
            position={[
              p.x * (1 - flat),
              p.y * (1 - flat),
              (p.z + 0.65 + (i - 15.5) * 0.045) * (1 - flat) +
                0.025 +
                i * 0.001,
            ]}
            rotation={[
              0,
              (1 - flat) * (1 - i * 0.055),
              (1 - flat) * (0.4 - i * 0.03),
            ]}
            scale={[
              THREE.MathUtils.lerp(2.05, 7, flat) * reveal,
              THREE.MathUtils.lerp(1.153, 3.9375, flat) * reveal,
              1,
            ]}
            visible={reveal > 0}
          >
            <planeGeometry />
            <meshBasicMaterial map={texture} side={THREE.DoubleSide} />
          </mesh>
        );
      })}
    </group>
  );
}
export default function KineticScene(props: {
  progress: number;
  pointer: [number, number];
}) {
  return (
    <Canvas
      frameloop="demand"
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 10], fov: 36 }}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
    >
      <ambientLight intensity={1.1} />
      <directionalLight position={[3, 4, 5]} intensity={3} />
      <directionalLight position={[-3, -1, 2]} color="#96cde8" intensity={2} />
      <Sculpture {...props} />
    </Canvas>
  );
}
