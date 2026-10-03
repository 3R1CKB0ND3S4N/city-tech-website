"use client";
import { Canvas } from "@react-three/fiber";
import { Component, type ReactNode } from "react";
class CanvasBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? (
      <p className="cgi-fallback">
        A visualização 3D não está disponível neste dispositivo.
      </p>
    ) : (
      this.props.children
    );
  }
}
export default function LampScene({
  view,
  angle,
}: {
  view: number;
  angle: number;
}) {
  const wire = view === 2;
  const color = view === 3 ? "#a6b1ba" : view === 1 ? "#bcc6ca" : "#617d8d";
  const material = (
    <meshStandardMaterial
      color={color}
      metalness={view === 0 ? 0.8 : view === 1 ? 0.55 : 0}
      roughness={view === 0 ? 0.23 : 0.65}
      wireframe={wire}
      side={2}
    />
  );
  return (
    <CanvasBoundary>
      <Canvas
        frameloop="demand"
        dpr={[1, 1.5]}
        camera={{ position: [3, 2.1, 5], fov: 36 }}
        gl={{ antialias: true, alpha: true }}
        fallback={
          <p className="cgi-fallback">
            WebGL indisponível. Luminária conceitual.
          </p>
        }
      >
        <ambientLight intensity={0.75} />
        <directionalLight position={[3, 5, 3]} intensity={3} color="#dfedf5" />
        <directionalLight
          position={[-3, 2, -2]}
          intensity={2}
          color="#89b6cf"
        />
        <group position={[0, -0.65, 0]} rotation={[0, angle, 0]}>
          <mesh position={[0, 0.08, 0]}>
            <cylinderGeometry args={[0.65, 0.7, 0.14, wire ? 24 : 64]} />
            {material}
          </mesh>
          <mesh position={[0, 0.85, 0]}>
            <cylinderGeometry args={[0.045, 0.055, 1.55, wire ? 10 : 32]} />
            {material}
          </mesh>
          <mesh position={[0, 1.55, 0]} rotation={[0.13, 0, 0.18]}>
            <sphereGeometry
              args={[
                0.76,
                wire ? 24 : 64,
                wire ? 12 : 32,
                0,
                Math.PI * 2,
                0,
                Math.PI / 2,
              ]}
            />
            {material}
          </mesh>
          {view === 0 && (
            <>
              <mesh
                position={[0, 1.53, 0]}
                rotation={[Math.PI / 2 + 0.13, 0, 0.18]}
              >
                <circleGeometry args={[0.7, 48]} />
                <meshStandardMaterial
                  color="#f0e1c1"
                  emissive="#ddc393"
                  emissiveIntensity={0.6}
                  side={2}
                />
              </mesh>
              <pointLight
                position={[0, 1.2, 0]}
                intensity={2}
                color="#ebd8ba"
                distance={3}
              />
            </>
          )}
          <mesh position={[0, -0.015, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[1.5, 64]} />
            <meshStandardMaterial color="#151e24" roughness={1} />
          </mesh>
        </group>
      </Canvas>
    </CanvasBoundary>
  );
}
