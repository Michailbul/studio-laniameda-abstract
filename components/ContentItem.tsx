'use client';

import type { Work } from '@/data/works';

interface ContentItemProps {
  work: Work;
  contentRef: (el: HTMLDivElement | null) => void;
}

export default function ContentItem({ work, contentRef }: ContentItemProps) {
  return (
    <div
      className="content"
      id={work.id}
      data-bg={work.bgId}
      ref={contentRef}
    >
      <h2 className="content__title">{work.title}</h2>
      {work.images.map((img, i) => (
        <div
          key={i}
          className={`content__img ${img.position}`}
          data-dir={img.direction}
        >
          <div
            className="content__img-inner"
            style={{ backgroundImage: `url(${img.src})` }}
          />
        </div>
      ))}
    </div>
  );
}
