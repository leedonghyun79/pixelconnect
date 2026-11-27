import Link from 'next/link';
import BrandCube from '@/components/BrandCube/BrandCube';
import styles from './PageTitleBanner.module.css';

interface PageTitleBannerProps {
  eyebrow?: string;
  title: string;
  sub: React.ReactNode;
  breadcrumb?: string;
  variant?: 'white' | 'pale' | 'navy' | 'simple';
}

export default function PageTitleBanner({ eyebrow, title, sub, breadcrumb, variant = 'white' }: PageTitleBannerProps) {
  if (variant === 'simple') {
    return (
      <section className={`${styles.hero} ${styles.heroSimple}`}>
        <div className={styles.container}>
          {breadcrumb && <nav className={styles.breadcrumb} aria-label="현재 위치">
            <Link href="/">홈</Link>
            <span className={styles.breadcrumbSep} aria-hidden="true">›</span>
            <span aria-current="page">{breadcrumb}</span>
          </nav>}
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.sub}>{sub}</p>
        </div>
      </section>
    );
  }

  const bgClass = variant === 'pale' ? styles.heroPale : variant === 'navy' ? styles.heroNavy : '';

  return (
    <section className={`${styles.hero} ${bgClass}`}>
      <div className={styles.decorations} aria-hidden="true">
        <BrandCube size={210} className={styles.cubeMain} />
        <BrandCube size={96} wireframe className={styles.cubeSecondary} />
      </div>
      <div className={styles.container}>
        <div className={styles.breadcrumb}>
          <Link href="/">홈</Link>
          <span className={styles.breadcrumbSep}>›</span>
          <span>{breadcrumb}</span>
        </div>
        <div className={styles.eyebrow}>{eyebrow}</div>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.sub}>{sub}</p>
      </div>
    </section>
  );
}
