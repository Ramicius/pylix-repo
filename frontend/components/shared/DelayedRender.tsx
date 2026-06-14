'use client';

import { useEffect, useState } from 'react';

export function DelayedRender({
  delayMs = 5000,
  children,
  fallback = <div>Loading...</div>,
}: {
  delayMs?: number;
  children: React.ReactNode;
  fallback?: React.ReactNode;
}) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const id = setTimeout(() => setReady(true), delayMs);
    return () => clearTimeout(id);
  }, [delayMs]);

  return ready ? <>{children}</> : <>{fallback}</>;
}