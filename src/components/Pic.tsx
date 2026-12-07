import Image from 'next/image';
import type { Img } from '@/lib/catalog';

/** Optimised image (AVIF/WebP, lazy-loaded) with descriptive alt text. */
export default function Pic({ img, sizes }: { img: Img; sizes: string }) {
  return <Image src={img.src} width={img.w} height={img.h} alt={img.alt} sizes={sizes} />;
}
