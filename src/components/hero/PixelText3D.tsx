import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

// 5x5 pixel font for letters used.
const FONT: Record<string, string[]> = {
  H: ["10001", "10001", "11111", "10001", "10001"],
  E: ["11111", "10000", "11110", "10000", "11111"],
  L: ["10000", "10000", "10000", "10000", "11111"],
  O: ["01110", "10001", "10001", "10001", "01110"],
  P: ["11110", "10001", "11110", "10000", "10000"],
  I: ["11111", "00100", "00100", "00100", "11111"],
  X: ["10001", "01010", "00100", "01010", "10001"],
  D: ["11110", "10001", "10001", "10001", "11110"],
  V: ["10001", "10001", "10001", "01010", "00100"],
  " ": ["00000", "00000", "00000", "00000", "00000"],
};

const COLORS = ["#ff3ea5", "#3ef0ff", "#c2ff3e", "#ffe23e", "#a64dff"];

export function PixelText3D({ text = "HELLO" }: { text?: string }) {
  const group = useRef<THREE.Group>(null);

  const cubes = useMemo(() => {
    const arr: { x: number; y: number; color: string }[] = [];
    const letterW = 5;
    const gap = 1;
    const totalW = text.length * letterW + (text.length - 1) * gap;
    const startX = -totalW / 2;
    text.split("").forEach((ch, li) => {
      const glyph = FONT[ch] ?? FONT[" "];
      glyph.forEach((row, ry) => {
        row.split("").forEach((c, cx) => {
          if (c === "1") {
            arr.push({
              x: startX + li * (letterW + gap) + cx,
              y: 4 - ry,
              color: COLORS[(li + ry) % COLORS.length],
            });
          }
        });
      });
    });
    return arr;
  }, [text]);

  useFrame(({ clock }) => {
    if (!group.current) return;
    const t = clock.getElapsedTime();
    group.current.rotation.y = Math.sin(t * 0.4) * 0.25;
    group.current.position.y = Math.sin(t * 0.8) * 0.15;
  });

  return (
    <group ref={group} position={[0, 0.5, 0]} scale={0.45}>
      {cubes.map((c, i) => (
        <mesh key={i} position={[c.x, c.y, 0]} castShadow>
          <boxGeometry args={[0.95, 0.95, 0.95]} />
          <meshStandardMaterial color={c.color} emissive={c.color} emissiveIntensity={0.35} />
        </mesh>
      ))}
    </group>
  );
}
