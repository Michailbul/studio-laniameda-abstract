'use client';

import { forwardRef } from 'react';
import { works } from '@/data/works';

interface BackgroundProps {
  videoRef: React.RefObject<HTMLVideoElement | null>;
}

const Background = forwardRef<Record<string, HTMLDivElement | null>, BackgroundProps>(
  ({ videoRef }, ref) => {
    const bgRefs = ref as React.MutableRefObject<Record<string, HTMLDivElement | null>>;

    return (
      <div className="background">
        {works.map((work) => (
          <div
            key={work.bgId}
            id={work.bgId}
            className="background__image"
            style={{ backgroundImage: `url(${work.bgSrc})` }}
            ref={(el) => {
              if (bgRefs?.current) bgRefs.current[work.bgId] = el;
            }}
          />
        ))}
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="background__video"
        >
          <source src="/media/bg-video.mp4" type="video/mp4" />
        </video>
      </div>
    );
  }
);

Background.displayName = 'Background';

export default Background;
