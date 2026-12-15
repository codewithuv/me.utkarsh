import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Preload } from "@react-three/drei";
import * as THREE from "three";
import { usePrefersReducedMotion } from "../../hooks";

/* Animated particle wave floor */
function WaveField() {
  const ref = useRef();
  const COLS = 90;
  const ROWS = 45;

  const { positions, colors } = useMemo(() => {
    const count = COLS * ROWS;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const gold = new THREE.Color("#e8b44c");
    const ice = new THREE.Color("#8fa8ff");

    let i = 0;
    for (let x = 0; x < COLS; x++) {
      for (let z = 0; z < ROWS; z++) {
        positions[i * 3] = (x - COLS / 2) * 0.55;
        positions[i * 3 + 1] = -3.2;
        positions[i * 3 + 2] = (z - ROWS / 2) * 0.55 - 4;
        const c = gold.clone().lerp(ice, x / COLS);
        colors[i * 3] = c.r;
        colors[i * 3 + 1] = c.g;
        colors[i * 3 + 2] = c.b;
        i++;
      }
    }
    return { positions, colors };
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const pos = ref.current.geometry.attributes.position;
    for (let k = 0; k < pos.count; k++) {
      const px = pos.getX(k);
      const pz = pos.getZ(k);
      pos.setY(
        k,
        -3.2 +
          Math.sin(px * 0.45 + t) * 0.55 +
          Math.cos(pz * 0.5 + t * 0.8) * 0.45
      );
    }
    pos.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        vertexColors
        transparent
        opacity={0.85}
        depthWrite={false}
      />
    </points>
  );
}

/* Rotating wireframe icosahedron "core" with glowing vertices */
function Core(props) {
  const outer = useRef();
  const inner = useRef();
  const verts = useRef();
  const geo = useMemo(() => new THREE.IcosahedronGeometry(2.4, 1), []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    outer.current.rotation.set(t * 0.12, t * 0.18, 0);
    inner.current.rotation.set(-t * 0.2, -t * 0.28, 0);
    verts.current.rotation.copy(outer.current.rotation);
    const pulse = 1 + Math.sin(t * 1.4) * 0.04;
    outer.current.scale.setScalar(pulse);
    verts.current.scale.setScalar(pulse);
  });

  return (
    <Float speed={1.4} rotationIntensity={0.3} floatIntensity={0.8}>
      <group {...props}>
        <lineSegments ref={outer}>
          <wireframeGeometry args={[geo]} />
          <lineBasicMaterial color="#8fa8ff" transparent opacity={0.35} />
        </lineSegments>
        <lineSegments ref={inner}>
          <wireframeGeometry args={[new THREE.IcosahedronGeometry(1.4, 0)]} />
          <lineBasicMaterial color="#e8b44c" transparent opacity={0.5} />
        </lineSegments>
        <points ref={verts} geometry={geo}>
          <pointsMaterial
            color="#e8b44c"
            size={0.07}
            transparent
            opacity={0.9}
            depthWrite={false}
          />
        </points>
      </group>
    </Float>
  );
}

/* Slowly drifting background particles */
function Drift() {
  const ref = useRef();
  const positions = useMemo(() => {
    const count = 220;
    const arr = new Float32Array(count * 3);
    for (let d = 0; d < count; d++) {
      arr[d * 3] = (Math.random() - 0.5) * 30;
      arr[d * 3 + 1] = (Math.random() - 0.5) * 14;
      arr[d * 3 + 2] = (Math.random() - 0.5) * 16 - 2;
    }
    return arr;
  }, []);

  useFrame(({ clock }) => {
    ref.current.rotation.y = clock.getElapsedTime() * 0.02;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#9db8ff"
        size={0.035}
        transparent
        opacity={0.5}
        depthWrite={false}
      />
    </points>
  );
}

/* Eased camera parallax that follows the pointer */
function CameraRig() {
  useFrame(({ camera, pointer }) => {
    camera.position.x += (pointer.x * 1.1 - camera.position.x) * 0.04;
    camera.position.y += (pointer.y * 0.7 - camera.position.y) * 0.04;
    camera.lookAt(0.8, 0, 0);
  });
  return null;
}

export default function HeroScene() {
  const wrap = useRef(null);
  const [visible, setVisible] = useState(true);
  const reduced = usePrefersReducedMotion();

  // Stop rendering when the hero is scrolled away — saves battery and GPU
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {
      threshold: 0,
    });
    if (wrap.current) io.observe(wrap.current);
    return () => io.disconnect();
  }, []);

  const frameloop = reduced ? "demand" : visible ? "always" : "never";

  return (
    <div className="hero-canvas" ref={wrap} aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 11], fov: 60 }}
        dpr={[1, 1.75]}
        frameloop={frameloop}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <fogExp2 attach="fog" args={["#0b0f1c", 0.055]} />
        <WaveField />
        <Core position={[3.4, 0.6, 0]} />
        <Drift />
        {!reduced && <CameraRig />}
        <Preload all />
      </Canvas>
    </div>
  );
}
