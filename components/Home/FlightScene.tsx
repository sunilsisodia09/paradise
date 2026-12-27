
"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, useGLTF } from "@react-three/drei";
import * as THREE from "three";

/* =========================================
   MODEL PREPARATION
========================================= */

function prepareModel(
  scene: THREE.Object3D,
  targetSize: number
) {
  const model = scene.clone(true);

  model.traverse((object) => {
    if (object instanceof THREE.Mesh) {
      object.castShadow = true;
      object.receiveShadow = true;
    }
  });

  const box = new THREE.Box3().setFromObject(model);
  const center = box.getCenter(new THREE.Vector3());
  const size = box.getSize(new THREE.Vector3());

  model.position.sub(center);

  const maxDimension = Math.max(
    size.x,
    size.y,
    size.z
  );

  if (maxDimension > 0) {
    model.scale.setScalar(targetSize / maxDimension);
  }

  return model;
}

/* =========================================
   COMPANY LOGO
========================================= */

function CompanyLogo() {
  return (
    <Html
      position={[0, 1.8, 0]}
      center
      distanceFactor={8}
      transform
      occlude={false}
    >
      <div className="helicopter-company-logo">
        <img
          src="/images/logo/logo.png"
          alt="Travel Paradise"
        />
      </div>
    </Html>
  );
}

/* =========================================
   AIRPLANE
========================================= */

function Airplane() {
  const airplaneRef = useRef<THREE.Group>(null);

  const { scene } = useGLTF("/models/aer.glb");

  const airplaneModel = useMemo(
    () => prepareModel(scene, 4.8),
    [scene]
  );

  /* =========================================
     AIRPLANE FLIGHT ANIMATION
  ========================================= */

  useFrame((state) => {
    if (!airplaneRef.current) return;

    const time = state.clock.elapsedTime;

    // Detect mobile screen
    const mobile = state.size.width <= 767;

    // Responsive screen width
    const width = state.viewport.width;

    const edge = width / 2 + 4;
    const distance = edge * 2;

    // Smooth flight speed
    const speed = 1.3;

    const travel = (time * speed) % (distance * 2);

    let x = 0;
    let direction = 1;

    // Left to right
    if (travel <= distance) {
      x = -edge + travel;
      direction = 1;
    } else {
      // Right to left
      x = edge - (travel - distance);
      direction = -1;
    }

    // Mobile airplane flies in empty space
    const flightHeight = mobile ? -2.1 : 0.2;

    // Aircraft position and gentle floating movement
    airplaneRef.current.position.set(
      x,
      flightHeight + Math.sin(time * 1.1) * 0.08,
      0
    );

    // Turn aircraft towards flying direction
    airplaneRef.current.rotation.y =
      direction === 1
        ? Math.PI / 2
        : -Math.PI / 2;

    // Calculate turning distance
    const distanceFromTurn =
      travel <= distance
        ? Math.min(travel, distance - travel)
        : Math.min(
            travel - distance,
            distance * 2 - travel
          );

    // Gentle aircraft banking
    const bank = THREE.MathUtils.clamp(
      (3 - distanceFromTurn) / 3,
      0,
      1
    );

    airplaneRef.current.rotation.z =
      direction * bank * 0.12;
  });

  return (
    <group ref={airplaneRef}>
      <primitive object={airplaneModel} />
      <CompanyLogo />
    </group>
  );
}

/* =========================================
   MAIN FLIGHT SCENE
========================================= */

export default function FlightScene() {
  return (
    <div className="hero-flight-scene">
      <Canvas
        camera={{
          position: [0, 1.5, 12],
          fov: 40,
        }}
        dpr={[1, 1.5]}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
        }}
      >
        <ambientLight intensity={1.8} />

        <directionalLight
          position={[5, 8, 5]}
          intensity={2.5}
        />

        <pointLight
          position={[-5, 3, -4]}
          intensity={1.5}
          color="#8bdfff"
        />

        <Suspense fallback={null}>
          <Airplane />
        </Suspense>
      </Canvas>
    </div>
  );
}

/* =========================================
   PRELOAD AIRPLANE ONLY
========================================= */

useGLTF.preload("/models/aer.glb");
