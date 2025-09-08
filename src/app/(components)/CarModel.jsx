import React from "react";
import { useGLTF } from "@react-three/drei";

export default function CarModel() {
  // Load the model
  const { scene } = useGLTF("/hitem3d.glb");

  return <primitive object={scene} scale={1.5} position={[0, -1, 0]} />;
}