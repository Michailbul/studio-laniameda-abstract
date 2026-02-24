'use client';

import { forwardRef } from 'react';
import ContentItem from './ContentItem';
import { works } from '@/data/works';

const ContentGrid = forwardRef<Record<string, HTMLDivElement | null>>((_, ref) => {
  const contentRefs = ref as React.MutableRefObject<Record<string, HTMLDivElement | null>>;

  return (
    <div className="frame__content">
      {works.map((work) => (
        <ContentItem
          key={work.id}
          work={work}
          contentRef={(el) => {
            if (contentRefs?.current) contentRefs.current[work.id] = el;
          }}
        />
      ))}
    </div>
  );
});

ContentGrid.displayName = 'ContentGrid';

export default ContentGrid;
