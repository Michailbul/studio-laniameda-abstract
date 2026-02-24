'use client';

import { useRef, useEffect, useCallback, useMemo } from 'react';
import gsap from 'gsap';
import { works } from '@/data/works';
import { usePreloadImages } from '@/hooks/usePreloadImages';
import Background from './Background';
import ContentGrid from './ContentGrid';

const clipPathDirections: Record<string, string> = {
  right: 'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)',
  left: 'polygon(100% 0%, 100% 0%, 100% 100%, 100% 100%)',
  top: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)',
  bottom: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)',
};

const clipPathFull = 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)';

function getClipPath(el: HTMLElement) {
  const dir = el.dataset.dir ?? '';
  return {
    from: clipPathDirections[dir] ?? clipPathFull,
    to: clipPathFull,
  };
}

export default function HoverGrid() {
  const contentRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const bgRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const titleMainRef = useRef<HTMLHeadingElement | null>(null);
  const tlMap = useRef<Record<string, { tlEnter?: gsap.core.Timeline; tlLeave?: gsap.core.Timeline }>>({});
  const hoverTimers = useRef<Record<string, ReturnType<typeof setTimeout>>>({});

  const allImageSrcs = useMemo(() => works.flatMap((w) => w.images.map((img) => img.src)), []);
  const loaded = usePreloadImages(allImageSrcs);

  const showWork = useCallback((workId: string) => {
    const work = works.find((w) => w.id === workId);
    if (!work) return;

    const contentEl = contentRefs.current[workId];
    const bgEl = bgRefs.current[work.bgId];
    if (!contentEl || !bgEl) return;

    const contentTitle = contentEl.querySelector('.content__title') as HTMLElement;
    const contentImages = [...contentEl.querySelectorAll('.content__img')] as HTMLElement[];
    const contentInnerImages = [...contentEl.querySelectorAll('.content__img-inner')] as HTMLElement[];

    const tls = tlMap.current[workId] ?? {};
    tls.tlEnter?.kill();
    tls.tlLeave?.kill();

    gsap.set(contentEl, { zIndex: 1 });
    contentEl.classList.add('content--current');

    const tl = gsap.timeline({ defaults: { duration: 0.95, ease: 'power4' } });

    tl.set(bgEl, { opacity: 1 })
      .fromTo(contentTitle, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1 }, 0)
      .fromTo(
        contentImages,
        {
          xPercent: () => gsap.utils.random(-10, 10),
          yPercent: () => gsap.utils.random(-10, 10),
          filter: 'brightness(300%)',
          clipPath: (_i: number, target: HTMLElement) => getClipPath(target).from,
        },
        {
          xPercent: 0,
          yPercent: 0,
          filter: 'brightness(100%)',
          clipPath: (_i: number, target: HTMLElement) => getClipPath(target).to,
        },
        0
      )
      .fromTo(contentInnerImages, { scale: 1.5 }, { scale: 1 }, 0);

    tlMap.current[workId] = { ...tls, tlEnter: tl };
  }, []);

  const hideWork = useCallback((workId: string) => {
    const work = works.find((w) => w.id === workId);
    if (!work) return;

    const contentEl = contentRefs.current[workId];
    const bgEl = bgRefs.current[work.bgId];
    if (!contentEl || !bgEl) return;

    const contentTitle = contentEl.querySelector('.content__title') as HTMLElement;
    const contentImages = [...contentEl.querySelectorAll('.content__img')] as HTMLElement[];
    const contentInnerImages = [...contentEl.querySelectorAll('.content__img-inner')] as HTMLElement[];

    const tls = tlMap.current[workId] ?? {};
    tls.tlEnter?.kill();
    tls.tlLeave?.kill();

    gsap.set(contentEl, { zIndex: 0 });

    const tl = gsap.timeline({
      defaults: { duration: 0.95, ease: 'power4' },
      onComplete: () => contentEl.classList.remove('content--current'),
    });

    tl.set(bgEl, { opacity: 0 }, 0.05)
      .to(contentTitle, { opacity: 0 }, 0)
      .to(contentImages, { clipPath: (_i: number, target: HTMLElement) => getClipPath(target).from }, 0)
      .to(contentInnerImages, { scale: 1.5 }, 0);

    tlMap.current[workId] = { ...tls, tlLeave: tl };
  }, []);

  const handleNavEnter = useCallback(() => {
    const targets = [videoRef.current, titleMainRef.current].filter(Boolean);
    gsap.killTweensOf(targets);
    gsap.to(targets, { duration: 0.6, ease: 'power4', opacity: 0 });
  }, []);

  const handleNavLeave = useCallback(() => {
    const targets = [videoRef.current, titleMainRef.current].filter(Boolean);
    gsap.killTweensOf(targets);
    gsap.to(targets, { duration: 0.6, ease: 'sine.in', opacity: 1 });
  }, []);

  const handleWorkEnter = useCallback(
    (workId: string) => {
      hoverTimers.current[workId] = setTimeout(() => showWork(workId), 30);
    },
    [showWork]
  );

  const handleWorkLeave = useCallback(
    (workId: string) => {
      clearTimeout(hoverTimers.current[workId]);
      hideWork(workId);
    },
    [hideWork]
  );

  useEffect(() => {
    return () => {
      Object.values(hoverTimers.current).forEach(clearTimeout);
    };
  }, []);

  return (
    <>
      <main>
        <div className={`frame${!loaded ? ' loading' : ''}`}>
          <div className="frame__title">
            <h1>
              <a href="#">AI Native</a> <a href="#">Creative</a> Agency
            </h1>
            <span>
              No slop. Just art.{' '}
              <a href="mailto:hello@laniameda.com">Book a meeting ↗</a>
            </span>
          </div>

          <nav
            className="frame__works"
            onMouseEnter={handleNavEnter}
            onMouseLeave={handleNavLeave}
          >
            <span>Our work</span>
            {works.map((work) => (
              <a
                key={work.id}
                href={`#${work.id}`}
                onMouseEnter={() => handleWorkEnter(work.id)}
                onMouseLeave={() => handleWorkLeave(work.id)}
              >
                {work.title}
              </a>
            ))}
          </nav>

          <div className="frame__tagline">
            We stay on the frontier of AI revolution. We actually care about art.
          </div>
          <div className="frame__site">Laniameda</div>
          <div className="frame__year">2025</div>
          <div className="frame__contact">
            <a href="mailto:hello@laniameda.com">Get in touch ↗</a>
          </div>
          <div className="frame__menu" />
          <div className="frame__links">
            <a href="#">Mantra</a>
            <a href="#">What We Do</a>
            <a href="mailto:hello@laniameda.com">Let&apos;s Talk</a>
          </div>

          <h2 className="frame__title-main" ref={titleMainRef}>
            <span>Studio</span> <span>Laniameda</span>
          </h2>

          <ContentGrid ref={contentRefs} />
        </div>
      </main>

      <Background ref={bgRefs} videoRef={videoRef} />
    </>
  );
}
