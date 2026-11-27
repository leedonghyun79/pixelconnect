'use client';
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import FlowWave3D from '@/components/FlowWave3D/FlowWave3D';
import Reveal from '@/components/common/Reveal/Reveal';
import WaveText from '@/components/common/WaveText/WaveText';
import styles from './FinalCTA.module.css';

interface FinalCTAProps {
  hide3D?: boolean;
}

export default function FinalCTA({ hide3D = false }: FinalCTAProps) {
  const sectionRef = useRef<HTMLElement>(null);

  // CTA + 푸터가 마지막 화면을 꽉 채우도록 실제 푸터 높이를 측정해 CTA 높이를 계산
  // (웨이브 모양이 캔버스 높이에 비례하므로 높이가 낮으면 웨이브가 눌려 보임)
  useEffect(() => {
    const section = sectionRef.current;
    const footer = document.getElementById('site-footer');
    if (!section || !footer) return;

    const updateHeight = () => {
      section.style.setProperty('--footer-height', `${footer.offsetHeight}px`);
    };
    updateHeight();

    const resizeObserver = new ResizeObserver(updateHeight);
    resizeObserver.observe(footer);
    return () => resizeObserver.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className={styles.section} id="contact" aria-labelledby="contact-title">
      {!hide3D && <div className={styles.canvasWrap} aria-hidden="true"><FlowWave3D className={styles.canvas} /></div>}
      <div className={styles.fade} aria-hidden="true" />
      <div className={styles.container}>
        <div className={styles.main}>
          <WaveText id="contact-title" className={styles.title} highlight="부담 없이 물어보세요." highlightClassName={styles.hl}>
            {'지금 고민 중인 홈페이지,\n부담 없이 물어보세요.'}
          </WaveText>
          <Reveal>
            <Link href="/contact" className={`btn btn-accent ${styles.cta}`}>
              무료 상담 신청하기 <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
