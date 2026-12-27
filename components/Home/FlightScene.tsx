
"use client";

import React, {
  Component,
  Suspense,
  useMemo,
  useRef,
  type ReactNode,
} from "react";

import { Canvas, useFrame } from "@react-three/fiber";
import {
  useGLTF,
  useTexture,
} from "@react-three/drei";

import * as THREE from "three";

import "./FlightScene.css";

/* =========================================
   ERROR BOUNDARY
========================================= */

class FlightErrorBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = {
    failed: false,
  };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error) {
    console.error("FlightScene error:", error);
  }

  render() {
    if (this.state.failed) {
      return (
        <div className="hero-flight-fallback">
          <div className="hero-flight-fallback-plane">
            ✈
          </div>
          <h3>Go Beyond. Feel More.</h3>
          <p>Travel Paradise – Journeys Made Memorable</p>
        </div>
      );
    }

    return this.props.children;
  }
}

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
      object.castShadow = false;
      object.receiveShadow = false;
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
   AIRPLANE COMPANY LOGO
   Attached to airplane group
========================================= */

function CompanyLogo() {
  const logoTexture = useTexture(
    "/images/logo/logo.png"
  );

  return (
    <sprite
      position={[0, 1.8, 0]}
      scale={[1.65, 0.85, 1]}
    >
      <spriteMaterial
        map={logoTexture}
        transparent
        depthWrite={false}
        toneMapped={false}
      />
    </sprite>
  );
}

/* =========================================
   AIRPLANE MODEL
========================================= */

function Airplane() {
  const airplaneRef = useRef<THREE.Group>(null);

  const { scene } = useGLTF("/models/aer.glb");

  const airplaneModel = useMemo(
    () => prepareModel(scene, 4.8),
    [scene]
  );

  useFrame((state, delta) => {
    const airplane = airplaneRef.current;

    if (!airplane) return;

    const time = state.clock.elapsedTime;
    const mobile = state.size.width <= 767;

    const width = state.viewport.width;
    const edge = width / 2 + 4;
    const distance = edge * 2;

    const speed = 1.3;
    const travel = (time * speed) % (distance * 2);

    let x: number;
    let direction: number;

    if (travel <= distance) {
      x = -edge + travel;
      direction = 1;
    } else {
      x = edge - (travel - distance);
      direction = -1;
    }

    const flightHeight = mobile ? -2.1 : 0.2;

    airplane.position.set(
      x,
      flightHeight + Math.sin(time * 1.1) * 0.08,
      0
    );

    // Airplane direction
    airplane.rotation.y =
      direction === 1
        ? Math.PI / 2
        : -Math.PI / 2;

    // Smooth banking near turning points
    const distanceFromTurn =
      travel <= distance
        ? Math.min(travel, distance - travel)
        : Math.min(
            travel - distance,
            distance * 2 - travel
          );

    const bank = THREE.MathUtils.clamp(
      (3 - distanceFromTurn) / 3,
      0,
      1
    );

    airplane.rotation.z = THREE.MathUtils.damp(
      airplane.rotation.z,
      direction * bank * 0.12,
      4,
      delta
    );
  });

  return (
    <group ref={airplaneRef}>
      {/* Airplane model */}
      <primitive object={airplaneModel} />

      {/* Logo moves with airplane */}
      <CompanyLogo />
    </group>
  );
}

/* =========================================
   LOADING FALLBACK
========================================= */

function FlightLoading() {
  return (
    <div className="hero-flight-loading">
      <span className="hero-flight-spinner" />
      <p>Preparing your journey...</p>
    </div>
  );
}

/* =========================================
   MAIN FLIGHT SCENE
========================================= */

export default function FlightScene() {
  return (
    <div className="hero-flight-scene">

      <div className="hero-flight-decoration hero-flight-decoration-one" />

      <div className="hero-flight-decoration hero-flight-decoration-two" />

      <FlightErrorBoundary>
        <Canvas
          camera={{
            position: [0, 1.5, 12],
            fov: 40,
          }}
          dpr={[1, 1.25]}
          gl={{
            alpha: true,
            antialias: false,
            powerPreference: "low-power",
            stencil: false,
            depth: true,
          }}
        >
          <ambientLight intensity={1.8} />

          <directionalLight
            position={[5, 8, 5]}
            intensity={2}
          />

          <pointLight
            position={[-5, 3, -4]}
            intensity={1.2}
            color="#8bdfff"
          />

          <Suspense fallback={<FlightLoading />}>
            <Airplane />
          </Suspense>
        </Canvas>
      </FlightErrorBoundary>

    </div>
  );
}

/* =========================================
   PRELOAD ASSETS
========================================= */

useGLTF.preload("/models/aer.glb");

useTexture.preload("/images/logo/logo.png");
