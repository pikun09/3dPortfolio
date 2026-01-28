"use client";

import { useState } from "react";
import Canvas from "@/components/Canvas";
import Preloader from "@/components/Preloader";
import Sections from "@/components/Sections";

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <>
      <Canvas />
      <Preloader onComplete={() => setIsLoaded(true)} />
      {isLoaded && <Sections />}
    </>
  );
}
