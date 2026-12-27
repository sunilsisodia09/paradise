"use client";
import { Canvas } from "@react-three/fiber";
import { Float, Icosahedron, MeshDistortMaterial } from "@react-three/drei";
function SceneObject(){return <Float speed={1.5} rotationIntensity={.5} floatIntensity={1}><Icosahedron args={[1.25,3]}><MeshDistortMaterial color="#d9efb0" roughness={.25} metalness={.1} distort={.28} speed={2}/></Icosahedron></Float>}
export default function TravelScene(){return <div className="travel-scene"><Canvas camera={{position:[0,0,4]}}><ambientLight intensity={1.5}/><directionalLight position={[3,3,4]} intensity={2}/><SceneObject/></Canvas></div>}
