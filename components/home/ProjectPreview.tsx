import HomeGraphic from './HomeGraphic';
import Image from 'next/image';
import styles from './ConsultingHome.module.css';

export default function ProjectPreview({ image, mobileImage, alt, status, url, caption = 'Actual application screenshot' }: { image: string; mobileImage?: string; alt: string; status: string; url?: string; caption?: string }) {
  return <figure className={styles.preview}>
    <div className={styles.browserFrame}><span aria-hidden="true">● ● ●</span><span>{url ? new URL(url, 'https://dattasable.com').hostname : 'Project preview'}</span><span>{status}</span></div>
    <HomeGraphic src={image} alt={alt} width={1440} height={900} sizes="(max-width: 760px) 90vw, (max-width: 1100px) 60vw, 55vw" />
    {mobileImage && <Image className={styles.mobilePreview} src={mobileImage} alt={`${alt} — mobile layout`} width={390} height={844} sizes="160px" />}
    <figcaption>{caption}</figcaption>
  </figure>;
}
