"use client";

import Image from "next/image";
import { useState } from "react";

export function Headshot() {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-accent/25 via-accent/10 to-transparent">
        <span className="text-4xl font-semibold text-accent/70">JS</span>
      </div>
    );
  }

  return (
    <Image
      src="/jake/headshot.jpg"
      alt="Jacob Sells"
      fill
      sizes="320px"
      className="object-cover"
      priority
      onError={() => setFailed(true)}
    />
  );
}
