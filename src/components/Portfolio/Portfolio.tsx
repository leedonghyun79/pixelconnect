import Link from 'next/link';
import styles from './Portfolio.module.css';
import { portfolioProjects as projects } from '@/data/portfolio';
import WaveText from '@/components/common/WaveText/WaveText';
import Reveal from '@/components/common/Reveal/Reveal';
import PortfolioCard from './PortfolioCard';

interface PortfolioProps {
  hideHeader?: boolean;
}

// 홈에서는 2열 × 2줄만 보여주고 나머지는 "전체 프로젝트 보기"로 넘긴다
const HOME_LIMIT = 4;
// 홈에서 빼는 프로젝트 (드림다이브는 홈 목록에서 제외, 전체 목록에는 그대로 있음)
const HOME_EXCLUDE = ['dreamdive'];

export default function Portfolio({ hideHeader = false }: PortfolioProps) {
  const list = hideHeader
    ? projects
    : projects.filter(p => !HOME_EXCLUDE.includes(p.slug)).slice(0, HOME_LIMIT);

  return (
    <section id="portfolio" className={`${styles.section} ${hideHeader ? styles.noPin : ''}`}>
      <div className={styles.container}>
        {!hideHeader && (
          <div className={styles.header}>
            <div className="section-eyebrow">OUR WORK</div>
            <WaveText className="section-title">함께 만든 브랜드들</WaveText>
            <p className={styles.sub}>
              다양한 업종의 브랜드와 함께 만든 홈페이지입니다.
            </p>
          </div>
        )}

        <div className={styles.grid}>
          {list.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 0.18} className={styles.cell}>
              <PortfolioCard project={p} />
            </Reveal>
          ))}
        </div>

        {!hideHeader && (
          <div className={styles.viewAll}>
            <Link href="/portfolio" className={styles.viewAllLink}>전체 프로젝트 보기</Link>
          </div>
        )}
      </div>
    </section>
  );
}
