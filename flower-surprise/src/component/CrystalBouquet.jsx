import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";

// Create a soft crystal lily petal.
function createPetal() {
  const shape = new THREE.Shape();

  shape.moveTo(0, 0);
  shape.bezierCurveTo(-0.12, 0.12, -0.28, 0.4, 0, 0.64);
  shape.bezierCurveTo(0.28, 0.4, 0.12, 0.12, 0, 0);

  return new THREE.ShapeGeometry(shape, 24);
}

// One crystal lily.
function CrystalLily({ position, scale = 1, rotation = 0 }) {
  const petal = useMemo(() => createPetal(), []);

  return (
    <group position={position} scale={scale} rotation={[0, 0, rotation]}>
      {Array.from({ length: 6 }).map((_, i) => (
        <mesh
          key={i}
          geometry={petal}
          rotation={[0, 0, (i * Math.PI * 2) / 6]}
          position={[0, 0, i * 0.006]}
        >
          <meshPhysicalMaterial
            color={i % 2 === 0 ? "#83caff" : "#c1e7ff"}
            metalness={0.22}
            roughness={0.12}
            transmission={0.35}
            thickness={0.5}
            clearcoat={1}
            emissive="#267bd0"
            emissiveIntensity={0.3}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}

      <mesh position={[0, 0, 0.09]}>
        <sphereGeometry args={[0.12, 24, 24]} />
        <meshStandardMaterial
          color="#f5d58a"
          metalness={0.85}
          roughness={0.17}
          emissive="#d69b32"
          emissiveIntensity={0.6}
        />
      </mesh>

      {Array.from({ length: 6 }).map((_, i) => {
        const angle = (i / 6) * Math.PI * 2;

        return (
          <mesh
            key={`stamen-${i}`}
            position={[Math.cos(angle) * 0.13, Math.sin(angle) * 0.13, 0.13]}
          >
            <sphereGeometry args={[0.035, 12, 12]} />
            <meshStandardMaterial
              color="#ffe5a1"
              emissive="#e9ae43"
              emissiveIntensity={0.7}
            />
          </mesh>
        );
      })}
    </group>
  );
}

// A capsule positioned between two points.
function Segment({ start, end, radius, color, material = "standard" }) {
  const data = useMemo(() => {
    const a = new THREE.Vector3(...start);
    const b = new THREE.Vector3(...end);
    const direction = new THREE.Vector3().subVectors(b, a);

    return {
      position: a.clone().add(b).multiplyScalar(0.5),
      quaternion: new THREE.Quaternion().setFromUnitVectors(
        new THREE.Vector3(0, 1, 0),
        direction.clone().normalize(),
      ),
      length: direction.length(),
    };
  }, [start, end]);

  return (
    <mesh position={data.position} quaternion={data.quaternion} castShadow>
      <capsuleGeometry args={[radius, data.length, 8, 16]} />

      {material === "physical" ? (
        <meshPhysicalMaterial
          color={color}
          roughness={0.2}
          metalness={0.12}
          clearcoat={1}
        />
      ) : (
        <meshStandardMaterial color={color} roughness={0.65} />
      )}
    </mesh>
  );
}

// Floating stylized girl.
function DivineGirl() {
  return (
    <group>
      {/* Flowing hair behind her head */}
      <mesh position={[0, 2.35, -0.2]} scale={[0.67, 0.78, 0.45]}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial color="#263c68" roughness={0.28} />
      </mesh>

      {/* Long hair strands */}
      <Segment
        start={[-0.43, 2.5, -0.15]}
        end={[-0.72, 0.95, -0.1]}
        radius={0.19}
        color="#304c7c"
      />

      <Segment
        start={[0.43, 2.5, -0.15]}
        end={[0.72, 0.95, -0.1]}
        radius={0.19}
        color="#304c7c"
      />

      <Segment
        start={[-0.3, 2.8, -0.15]}
        end={[-0.48, 1.15, -0.2]}
        radius={0.12}
        color="#5576a9"
      />

      <Segment
        start={[0.3, 2.8, -0.15]}
        end={[0.48, 1.15, -0.2]}
        radius={0.12}
        color="#5576a9"
      />

      {/* Neck */}
      <mesh position={[0, 1.82, 0]}>
        <cylinderGeometry args={[0.13, 0.15, 0.3, 20]} />
        <meshStandardMaterial color="#f5d7cc" />
      </mesh>

      {/* Face */}
      <mesh position={[0, 2.3, 0.08]} scale={[0.43, 0.53, 0.38]}>
        <sphereGeometry args={[1, 40, 40]} />
        <meshStandardMaterial color="#ffe0d2" roughness={0.55} />
      </mesh>

      {/* Front hair */}
      <mesh position={[-0.21, 2.68, 0.24]} rotation={[0, 0, -0.2]}>
        <sphereGeometry args={[0.3, 24, 24]} />
        <meshStandardMaterial color="#263c68" roughness={0.3} />
      </mesh>

      <mesh position={[0.19, 2.69, 0.24]} rotation={[0, 0, 0.2]}>
        <sphereGeometry args={[0.3, 24, 24]} />
        <meshStandardMaterial color="#263c68" roughness={0.3} />
      </mesh>

      {/* Eyes */}
      {[-0.16, 0.16].map((x, i) => (
        <group key={i} position={[x, 2.34, 0.418]}>
          <mesh>
            <sphereGeometry args={[0.045, 20, 20]} />
            <meshStandardMaterial color="#344c72" />
          </mesh>
          <mesh position={[0, 0.017, 0.032]}>
            <sphereGeometry args={[0.014, 12, 12]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
        </group>
      ))}

      {/* Small smile */}
      <mesh position={[0, 2.15, 0.442]} scale={[0.055, 0.012, 0.01]}>
        <sphereGeometry args={[1, 16, 16]} />
        <meshBasicMaterial color="#bd7180" />
      </mesh>

      {/* Earrings */}
      {[-0.43, 0.43].map((x) => (
        <mesh key={x} position={[x, 2.17, 0.08]}>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshStandardMaterial
            color="#f3d28c"
            metalness={0.85}
            roughness={0.18}
          />
        </mesh>
      ))}

      {/* Elegant flowing white dress */}
      <mesh position={[0, 0.78, 0]} scale={[1, 1, 0.65]}>
        <coneGeometry args={[0.9, 1.8, 48, 1]} />
        <meshPhysicalMaterial
          color="#f4f8ff"
          roughness={0.28}
          metalness={0.08}
          clearcoat={0.8}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Upper bodice */}
      <mesh position={[0, 1.52, 0.02]} scale={[0.42, 0.58, 0.34]}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshPhysicalMaterial color="#e8f2ff" roughness={0.3} clearcoat={1} />
      </mesh>

      {/* Blue waist ribbon */}
      <mesh position={[0, 1.12, 0.02]} scale={[0.72, 0.075, 0.48]}>
        <sphereGeometry args={[0.65, 24, 16]} />
        <meshStandardMaterial color="#75b9ee" metalness={0.3} />
      </mesh>

      {/* Arms reaching forward */}
      <Segment
        start={[-0.32, 1.48, 0.03]}
        end={[-0.7, 1.18, 0.62]}
        radius={0.115}
        color="#ffe0d2"
      />

      <Segment
        start={[0.32, 1.48, 0.03]}
        end={[0.7, 1.18, 0.62]}
        radius={0.115}
        color="#ffe0d2"
      />

      {/* Hands */}
      <mesh position={[-0.7, 1.18, 0.65]} scale={[0.16, 0.12, 0.1]}>
        <sphereGeometry args={[1, 24, 24]} />
        <meshStandardMaterial color="#ffe0d2" />
      </mesh>

      <mesh position={[0.7, 1.18, 0.65]} scale={[0.16, 0.12, 0.1]}>
        <sphereGeometry args={[1, 24, 24]} />
        <meshStandardMaterial color="#ffe0d2" />
      </mesh>

      {/* Small decorative dress ornament */}
      <mesh position={[0, 0.95, 0.59]}>
        <octahedronGeometry args={[0.12, 1]} />
        <meshStandardMaterial
          color="#b3e0ff"
          metalness={0.5}
          roughness={0.15}
          emissive="#68baff"
          emissiveIntensity={0.4}
        />
      </mesh>
    </group>
  );
}

// Bouquet held in front of the character.
function GiftBouquet() {
  return (
    <group position={[0, 1.4, 1.02]}>
      <CrystalLily position={[-0.52, 0.02, 0]} scale={0.64} rotation={-0.3} />
      <CrystalLily
        position={[-0.27, 0.36, 0.03]}
        scale={0.78}
        rotation={-0.12}
      />
      <CrystalLily position={[0, 0.48, 0.04]} scale={0.9} rotation={0} />
      <CrystalLily position={[0.3, 0.34, 0.03]} scale={0.78} rotation={0.12} />
      <CrystalLily position={[0.53, 0.02, 0]} scale={0.64} rotation={0.3} />

      {/* Decorative blue ribbon */}
      <mesh position={[0, -0.32, 0.05]} rotation={[0, 0, 0]}>
        <torusGeometry args={[0.3, 0.035, 12, 48]} />
        <meshStandardMaterial
          color="#e2bd72"
          metalness={0.85}
          roughness={0.18}
          emissive="#9e702d"
          emissiveIntensity={0.2}
        />
      </mesh>
    </group>
  );
}

export default function CrystalBouquet({ opened = false }) {
  const sceneRef = useRef();

  useFrame(({ clock }) => {
    if (!sceneRef.current) return;

    const target = opened ? 1 : 0;
    const current = sceneRef.current.scale.x;

    const next = THREE.MathUtils.lerp(current, target, 0.045);

    sceneRef.current.scale.setScalar(next);

    if (opened) {
      sceneRef.current.position.y =
        -0.35 + Math.sin(clock.elapsedTime * 0.65) * 0.07;
    }
  });

  return (
    <>
      <color attach="background" args={["#07152d"]} />
      <fog attach="fog" args={["#07152d", 9, 19]} />

      <ambientLight intensity={1.1} />

      <directionalLight position={[-4, 6, 6]} intensity={2.4} color="#c9e5ff" />

      <pointLight
        position={[0, 3, 4]}
        intensity={65}
        distance={12}
        color="#76baff"
      />

      <pointLight
        position={[-3, 1, 1]}
        intensity={30}
        distance={9}
        color="#d6edff"
      />

      <pointLight
        position={[3, 2, -2]}
        intensity={35}
        distance={10}
        color="#a78aff"
      />

      {/* Character and bouquet appear together */}
      <group ref={sceneRef} scale={0} position={[0, -0.35, 0]}>
        <Float speed={1} rotationIntensity={0.025} floatIntensity={0.1}>
          <DivineGirl />
          <GiftBouquet />
        </Float>
      </group>

      {/* Celestial particles */}
      <Sparkles
        count={130}
        scale={[8, 7, 5]}
        size={2.5}
        speed={0.3}
        opacity={0.85}
        color="#a8d8ff"
      />

      <Sparkles
        count={55}
        scale={[6, 6, 4]}
        size={3}
        speed={0.2}
        opacity={0.7}
        color="#f2d18d"
      />

      <Sparkles
        count={35}
        scale={[5, 5, 3]}
        size={4}
        speed={0.15}
        opacity={0.5}
        color="#ffffff"
      />
    </>
  );
}
