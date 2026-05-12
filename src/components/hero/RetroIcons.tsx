import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const ITEMS = [
  { color: "#ff3ea5", radius: 5, speed: 0.4, y: 1.5, size: 0.7, shape: "box" as const },
  { color: "#3ef0ff", radius: 6, speed: -0.3, y: -0.5, size: 0.6, shape: "torus" as const },
  { color: "#c2ff3e", radius: 5.5, speed: 0.25, y: 2.5, size: 0.8, shape: "octa" as const },
  { color: "#ffe23e", radius: 6.5, speed: -0.45, y: 0.8, size: 0.55, shape: "cyl" as const },
  { color: "#a64dff", radius: 5.2, speed: 0.35, y: -1.2, size: 0.65, shape: "cone" as const },
];

export function RetroIcons() {
  const refs = useRef<(THREE.Mesh | null)[]>([]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    ITEMS.forEach((it, i) => {
      const m = refs.current[i];
      if (!m) return;
      const a = t * it.speed + (i * Math.PI * 2) / ITEMS.length;
      m.position.set(
        Math.cos(a) * it.radius,
        it.y + Math.sin(t + i) * 0.3,
        Math.sin(a) * it.radius,
      );
      m.rotation.x = t * 0.6;
      m.rotation.y = t * 0.8;
    });
  });

  return (
    <group>
      {ITEMS.map((it, i) => (
        <mesh
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
        >
          {it.shape === "box" && <boxGeometry args={[it.size, it.size, it.size * 0.2]} />}
          {it.shape === "torus" && <torusGeometry args={[it.size, it.size * 0.2, 8, 16]} />}
          {it.shape === "octa" && <octahedronGeometry args={[it.size, 0]} />}
          {it.shape === "cyl" && (
            <cylinderGeometry args={[it.size * 0.6, it.size * 0.6, 0.2, 16]} />
          )}
          {it.shape === "cone" && <coneGeometry args={[it.size, it.size * 1.6, 6]} />}
          <meshStandardMaterial
            color={it.color}
            emissive={it.color}
            emissiveIntensity={0.4}
            flatShading
          />
        </mesh>
      ))}
    </group>
  );
}
