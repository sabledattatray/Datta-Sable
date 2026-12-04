import Image, { type ImageProps } from 'next/image';
import styles from './HomeGraphic.module.css';

/** Theme-specific artwork; application screenshots retain their original colors. */
export default function HomeGraphic(props: ImageProps) {
  const source = String(props.src);
  const darkSource = source.replace(/(-640)?\.webp$/, '-dark$1.webp');
  return <span className={styles.graphic}>
    <Image {...props} alt={props.alt} className={`${props.className || ''} ${styles.light}`} />
    <Image {...props} alt={props.alt} src={darkSource} className={`${props.className || ''} ${styles.dark}`} />
  </span>;
}
