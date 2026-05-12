import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function GridFloor() {
  const ref = useRef<THREE.GridHelper>(null);
  const grid = useMemo(() => {
    const g = new THREE.GridHelper(60, 60, "#ff3ea5", "#3ef0ff");
    (g.material as THREE.Material).transparent = true;
    (g.material as THREE.Material).opacity = 0.55;
    return g;
  }, []);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.position.set(0, -2.2, (clock.getElapsedTime() * 1.2) % 1);
  });

  return <primitive ref={ref} object={grid} />;
}
