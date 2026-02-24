'use client';

import { useState, useEffect } from 'react';

export function usePreloadImages(srcs: string[]) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const promises = srcs.map(
      (src) =>
        new Promise<void>((resolve) => {
          const img = new Image();
          img.onload = () => resolve();
          img.onerror = () => resolve();
          img.src = src;
        })
    );
    Promise.all(promises).then(() => setLoaded(true));
  }, [srcs]);

  return loaded;
}
