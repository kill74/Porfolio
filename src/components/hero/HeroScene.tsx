import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo } from "react";
import { ChromaticAberration, EffectComposer } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import { Suspense } from "react";
import * as THREE from "three";
import { GridFloor } from "./GridFloor";
import { PixelText3D } from "./PixelText3D";
import { RetroIcons } from "./RetroIcons";

function CameraRig() {
  const { camera, mouse } = useThree();
  const target = useMemo(() => new THREE.Vector3(), []);

  useFrame(() => {
    target.set(mouse.x * 2.5, -mouse.y * 1.5 + 1.2, camera.position.z);
    camera.position.lerp(target, 0.05);
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export function HeroScene() {
  const offset = useMemo(() => new THREE.Vector2(0.0015, 0.0015), []);

  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 1.5, 8], fov: 55 }}
      gl={{ antialias: false }}
      className="!absolute inset-0"
    >
      <color attach="background" args={["#0b0a1f"]} />
      <fog attach="fog" args={["#0b0a1f", 10, 24]} />
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 8, 5]} intensity={1.2} color="#ff66cc" />
      <directionalLight position={[-6, 4, -3]} intensity={0.8} color="#66ffff" />

      <Suspense fallback={null}>
        <PixelText3D text="HELLO" />
        <RetroIcons />
        <GridFloor />
      </Suspense>

      <CameraRig />

      <EffectComposer>
        <ChromaticAberration
          blendFunction={BlendFunction.NORMAL}
          offset={offset}
        />
      </EffectComposer>
    </Canvas>
  );
}