'use client';
import { useState } from 'react';
import { formatDate } from '@/utils/formatDate';
import styles from '../../page.module.css';
import Reveal from '@/components/common/Reveal/Reveal';
import SculptedIcon from '@/components/SculptedIcon/SculptedIcon';

const categories = ['전체', '홈페이지 기획', '전환율 최적화', '유지보수', '디자인 트렌드', '마케팅'];

export interface ColumnCard {
  id: string;
  slug: string;
  title: string;
  category: string;
  thumbnail: string | null;
  publishedAt: string; // ISO
}

export default function ColumnList({ articles }: { articles: ColumnCard[] }) {
  const [active, setActive] = useState('전체');
  const filtered = active === '전체' ? articles : articles.filter((a) => a.category === active);

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {/* Filter */}
        <div className={styles.filters}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              aria-pressed={active === cat}
              className={`${styles.filterBtn} ${active === cat ? styles.filterActive : ''}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className={styles.grid}>
          {filtered.map((article, i) => (
            <Reveal key={article.id} delay={(i % 2) * 0.18}>
              <a href={`/column/${article.slug}`} style={{ display: 'block', textDecoration: 'none' }}>
                <article className={styles.card}>
                  <div className={styles.thumb}>
                    {article.thumbnail ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={article.thumbnail}
                        alt={article.title}
                        className={styles.thumbImg}
                      />
                    ) : (
                      <div className={styles.thumbInner}><SculptedIcon kind="insights" size={160} className={styles.thumbArtwork} /><span className={styles.thumbLabel}>PIXEL INSIGHTS</span></div>
                    )}
                  </div>
                  <div className={styles.cardBody}>
                    <h3 className={styles.cardTitle}>{article.title}</h3>
                    <div className={styles.cardMeta}>
                      <span className={styles.cat}>{article.category}</span>
                      <span className={styles.date}>{formatDate(article.publishedAt)}</span>
                    </div>
                  </div>
                </article>
              </a>
            </Reveal>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className={styles.empty} role="status">
            {articles.length === 0
              ? '아직 발행된 칼럼이 없습니다.'
              : '해당 카테고리의 글이 아직 없습니다.'}
          </p>
        )}
      </div>
    </section>
  );
}
