import type { CSSProperties } from 'react';
import styles from './BrandCube.module.css';

interface BrandCubeProps {
  size?: number;
  wireframe?: boolean;
  className?: string;
}

export default function BrandCube({ size = 72, wireframe = false, className = '' }: BrandCubeProps) {
  return (
    <span
      className={`${styles.scene} ${wireframe ? styles.wireframe : ''} ${className}`}
      style={{ '--cube-size': `${size}px` } as CSSProperties}
      aria-hidden="true"
      data-brand-cube=""
    >
      <span className={styles.cube}>
        <span className={`${styles.face} ${styles.front}`} />
        <span className={`${styles.face} ${styles.back}`} />
        <span className={`${styles.face} ${styles.left}`} />
        <span className={`${styles.face} ${styles.right}`} />
        <span className={`${styles.face} ${styles.top}`} />
        <span className={`${styles.face} ${styles.bottom}`} />
      </span>
    </span>
  );
}
