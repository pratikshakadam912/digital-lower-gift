import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Sparkles, Float, useTexture } from "@react-three/drei";
import * as THREE from "three";

function SerenaArtwork({ opened }) {
  const texture = useTexture("/images/serena-gift.png");

  const groupRef = useRef();
  const materialRef = useRef();

  const { viewport } = useThree();

  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;

  const imageAspect = 1648 / 928;
  const viewAspect = viewport.width / viewport.height;

  const width =
    viewAspect > imageAspect
      ? viewport.width * 0.94
      : viewport.height * imageAspect * 0.94;

  const height = width / imageAspect;

  useFrame(({ clock }, delta) => {
    if (!groupRef.current || !materialRef.current) return;

    const time = clock.elapsedTime;

    const targetOpacity = opened ? 1 : 0;

    materialRef.current.opacity = THREE.MathUtils.damp(
      materialRef.current.opacity,
      targetOpacity,
      2.5,
      delta,
    );

    // Smooth entrance.
    const targetScale = opened ? 1 : 0.88;

    const scale = THREE.MathUtils.damp(
      groupRef.current.scale.x,
      targetScale,
      2,
      delta,
    );

    groupRef.current.scale.setScalar(scale);

    if (opened) {
      // Gentle floating movement.
      groupRef.current.position.y = Math.sin(time * 0.8) * 0.055;

      // Very subtle character sway.
      groupRef.current.rotation.z = Math.sin(time * 0.45) * 0.012;

      // A gentle speaking rhythm.
      // This animates the artwork as a whole,
      // not the actual mouth.
      const speakingPulse = 1 + Math.sin(time * 8) * 0.002;

      groupRef.current.scale.set(scale * speakingPulse, scale, scale);
    }
  });

  return (
    <group ref={groupRef}>
      <mesh position={[0, 0, -1]}>
        <planeGeometry args={[width, height]} />

        <meshBasicMaterial
          ref={materialRef}
          map={texture}
          transparent
          opacity={0}
          toneMapped={false}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

function MagicalAtmosphere({ opened }) {
  return (
    <>
      {/* Blue celestial particles */}
      <Sparkles
        count={150}
        scale={[10, 7, 3]}
        size={2.5}
        speed={0.3}
        opacity={opened ? 0.9 : 0}
        color="#a9d8ff"
      />

      {/* Golden magical dust */}
      <Sparkles
        count={75}
        scale={[8, 6, 3]}
        size={3}
        speed={0.2}
        opacity={opened ? 0.8 : 0}
        color="#f5d99c"
      />

      {/* White glowing particles */}
      <Sparkles
        count={45}
        scale={[7, 5, 3]}
        size={4}
        speed={0.15}
        opacity={opened ? 0.7 : 0}
        color="#ffffff"
      />

      {/* Soft background lights */}
      <pointLight
        position={[0, 2, 3]}
        intensity={opened ? 45 : 0}
        distance={15}
        color="#80c4ff"
      />

      <pointLight
        position={[-4, 2, 2]}
        intensity={opened ? 20 : 0}
        distance={10}
        color="#c8a7ff"
      />

      <pointLight
        position={[4, -2, 2]}
        intensity={opened ? 20 : 0}
        distance={10}
        color="#ffe1a8"
      />
    </>
  );
}

export default function CrystalBouquet({ opened = false }) {
  return (
    <>
      <color attach="background" args={["#07152d"]} />

      <fog attach="fog" args={["#07152d", 12, 22]} />

      <ambientLight intensity={1.5} />

      <Float speed={0.6} rotationIntensity={0.015} floatIntensity={0.08}>
        <SerenaArtwork opened={opened} />
      </Float>

      <MagicalAtmosphere opened={opened} />
    </>
  );
}
