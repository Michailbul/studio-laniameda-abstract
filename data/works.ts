export interface WorkImage {
  src: string;
  position: string;
  direction: 'right' | 'left' | 'top' | 'bottom';
}

export interface Work {
  id: string;
  title: string;
  bgId: string;
  bgSrc: string;
  images: WorkImage[];
}

export const works: Work[] = [
  {
    id: 'content-1',
    title: 'AI Short Film',
    bgId: 'bg-1',
    bgSrc: '/media/beige1.jpg',
    images: [
      { src: '/media/1.jpg', position: 'pos-1', direction: 'right' },
      { src: '/media/2.jpg', position: 'pos-2', direction: 'left' },
      { src: '/media/3.jpg', position: 'pos-3', direction: 'top' },
    ],
  },
  {
    id: 'content-2',
    title: 'Game Trailer',
    bgId: 'bg-2',
    bgSrc: '/media/red1.jpg',
    images: [
      { src: '/media/4.jpg', position: 'pos-4', direction: 'bottom' },
      { src: '/media/5.jpg', position: 'pos-5', direction: 'right' },
      { src: '/media/6.jpg', position: 'pos-6', direction: 'right' },
    ],
  },
  {
    id: 'content-3',
    title: 'Ethereal Launch',
    bgId: 'bg-3',
    bgSrc: '/media/pink.jpg',
    images: [
      { src: '/media/7.jpg', position: 'pos-7', direction: 'right' },
      { src: '/media/8.jpg', position: 'pos-8', direction: 'bottom' },
      { src: '/media/9.jpg', position: 'pos-9', direction: 'left' },
    ],
  },
  {
    id: 'content-4',
    title: 'Kinetic Brand',
    bgId: 'bg-4',
    bgSrc: '/media/beige2.jpg',
    images: [
      { src: '/media/10.jpg', position: 'pos-10', direction: 'left' },
      { src: '/media/11.jpg', position: 'pos-11', direction: 'right' },
      { src: '/media/12.jpg', position: 'pos-12', direction: 'right' },
    ],
  },
  {
    id: 'content-5',
    title: 'AI Pipeline',
    bgId: 'bg-5',
    bgSrc: '/media/red2.jpg',
    images: [
      { src: '/media/13.jpg', position: 'pos-13', direction: 'right' },
      { src: '/media/14.jpg', position: 'pos-14', direction: 'bottom' },
      { src: '/media/15.jpg', position: 'pos-15', direction: 'right' },
    ],
  },
];
