"use client"

import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls,Html } from "@react-three/drei";

import CarModel from "./(components)/CarModel";


export default function App() {
  return (
    <div style={{ height: "100vh", width: "100vw" }}>
      <Canvas camera={{ position: [5, 2, 5], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />

        {/* Use Html for fallback */}
        <Suspense
          fallback={
            <Html center>
              <div style={{ color: "white", fontSize: "1.5rem" }}>
                Loading Model...
              </div>
            </Html>
          }
        >
          <CarModel />
        </Suspense>

        <OrbitControls />
      </Canvas>
    </div>
  );
}
