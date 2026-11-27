import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { PortfolioProject } from '@/data/portfolio';
import styles from './PortfolioCard.module.css';

export default function PortfolioCard({ project }: { project: PortfolioProject }) {
  const preview = project.slug === 'novaint' ? '/portfolio_img/NOVAINT_hero.webp' : project.images[0] || project.img;

  return (
    <Link href={`/portfolio/${project.slug}`} className={styles.card} aria-label={`${project.title} 제작 사례 보기`}>
      <div className={styles.image}>
        <Image src={preview} alt={`${project.title} 홈페이지 제작 사례`} fill sizes="(max-width: 680px) calc(100vw - 48px), (max-width: 1100px) calc((100vw - 112px) / 2), (max-width: 1440px) calc((100vw - 160px) / 2), 640px" className={styles.thumbnail} />
        <span className={styles.visit} aria-hidden="true"><ArrowUpRight size={20} /></span>
      </div>
      <div className={styles.info}><h3>{project.title}</h3><span>{project.category}</span></div>
    </Link>
  );
}
