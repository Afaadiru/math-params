"use client";

import { ReactLenis } from "lenis/react";
import { useEffect, useState } from "react";

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const [isClient, setIsClient] = useState(false);
  
  useEffect(() => {
    // eslint-disable-next-line react-hooks/exhaustive-deps
    setIsClient(true);
  }, []);

  if (!isClient) return <>{children}</>;

  return (
    <ReactLenis root options={{ lerp: 0.03, duration: 2.0, smoothWheel: true }}>
      {children}
    </ReactLenis>
  );
}