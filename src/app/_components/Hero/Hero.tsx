import Image from 'next/image';
import Link from 'next/link';
import HeroSculpture from './HeroSculpture';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero} id="hero" aria-labelledby="hero-title" lang="en">
      <div className={styles.container}>
        <div className={styles.visual} aria-hidden="true">
          <div className={styles.art}>
            <HeroSculpture>
              <Image src="/images/hero-pixel-p.webp" alt="" fill sizes="(max-width: 680px) 120vw, (max-height: 740px) 76vh, 760px" preload className={styles.sculpture} />
            </HeroSculpture>
          </div>
        </div>
        <div className={styles.copy}>
          {/* 한글 검색 키워드를 h1 안에 함께 둬서 SEO를 챙긴다 */}
          <h1 id="hero-title" className={styles.title}>
            <span className={styles.kicker} lang="ko">홈페이지 제작 · 기획부터 개발까지</span>{' '}
            <span className={styles.line}>YOUR VISION,</span>{' '}
            <span className={`${styles.line} ${styles.lineSecond}`}>BUILT FOR THE WEB</span>
          </h1>
          <div className={styles.actions} lang="ko">
            <Link href="/contact" className={styles.primary}>프로젝트 문의</Link>
            <a href="#portfolio" className={styles.secondary}>작업 사례 보기</a>
          </div>
        </div>
      </div>
    </section>
  );
}
