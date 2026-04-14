"use client";

// ============================================================
// Personagem animado usando ficheiro Lottie (xalana.json)
// Estado: "idle" | "talking" | "thinking"
// ============================================================

import React, { useEffect, useRef } from "react";
import Lottie, { LottieRefCurrentProps } from "lottie-react";
import xalanaAnimation from "@/public/xalana.json";

interface AnimatedCharacterProps {
  primaryColor: string;
  name: string;
  state?: "idle" | "talking" | "thinking";
  size?: number;
}

export function AnimatedCharacter({
  name,
  state = "idle",
  size = 80,
}: AnimatedCharacterProps) {
  const lottieRef = useRef<LottieRefCurrentProps>(null);

  // Ajusta a velocidade conforme o estado do bot
  useEffect(() => {
    if (!lottieRef.current) return;
    const speed = state === "talking" ? 1.5 : state === "thinking" ? 0.6 : 1;
    lottieRef.current.setSpeed(speed);
  }, [state]);

  return (
    <div
      aria-label={`Personagem ${name}`}
      style={{ width: size, height: size, flexShrink: 0 }}
    >
      <Lottie
        lottieRef={lottieRef}
        animationData={xalanaAnimation}
        loop
        autoplay
        style={{ width: "100%", height: "100%" }}
      />
    </div>
  );
}
