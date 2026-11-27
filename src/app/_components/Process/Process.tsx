'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';
import styles from './Process.module.css';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  { num: '01', title: '상담·견적', detail: '참고 사이트와 필요한 기능을 알려주시면 구성과 예상 비용을 무료로 정리해 드립니다.' },
  { num: '02', title: '계약·기획', detail: '계약 후 착수금 50%를 결제하고, 메뉴 구조와 필요한 자료를 함께 정리합니다.' },
  { num: '03', title: '디자인·시안', detail: '메인 페이지 시안으로 방향을 먼저 맞춘 뒤 나머지 페이지로 확장합니다.' },
  { num: '04', title: '수정·런칭', detail: '플랜별 수정 횟수 안에서 피드백을 반영해 오픈하고, 잔금 50%를 결제합니다.' },
];

export default function Process() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const fillRefs = useRef<(HTMLDivElement | null)[]>([]);

  // 고정(pin) 없이, 타임라인이 화면을 지나가는 만큼 01 → 04 가 하나씩 채워진다.
  // 스크롤을 올리면 다시 비워진다 (scrub).
  useEffect(() => {
    const timeline = timelineRef.current;
    if (!timeline) return;

    const last = steps.length - 1;
    const render = (p: number) => {
      // 끝까지 확실히 채워지도록 진행률의 앞 90%에서 100%가 되게 리매핑
      const t = Math.min(1, p / 0.9) * last;
      stepRefs.current.forEach((el, i) => {
        el?.classList.toggle(styles.active, t >= i - 0.02);
      });
      fillRefs.current.forEach((el, i) => {
        if (el) el.style.transform = `scaleY(${Math.min(1, Math.max(0, t - i))})`;
      });
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      render(1);
      return;
    }

    render(0);
    const trigger = ScrollTrigger.create({
      trigger: timeline,
      start: 'top 70%',
      end: 'bottom 70%',
      scrub: true,
      onUpdate: self => render(self.progress),
    });
    return () => trigger.kill();
  }, []);

  // 섹션 래퍼·제목은 사용하는 페이지(메인)에서 그린다. 여기선 타임라인 + 사이드 CTA만.
  return (
        <div className={styles.body}>
          <div className={styles.timeline} ref={timelineRef}>
            {steps.map((step, i) => (
              <div
                key={step.num}
                ref={el => { stepRefs.current[i] = el; }}
                data-idx={i}
                className={styles.step}
              >
                <div className={styles.stepNum}>{step.num}</div>
                <div className={styles.connector}>
                  <div className={styles.dot} />
                  {i < steps.length - 1 && (
                    <div className={styles.line}>
                      <div className={styles.lineFill} ref={el => { fillRefs.current[i] = el; }} />
                    </div>
                  )}
                </div>
                <div className={styles.stepContent}>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepDetail}>{step.detail}</p>
                </div>
              </div>
            ))}
          </div>

          <aside className={styles.aside}>
            <div className={styles.asideCta}>
              <p className={styles.asideCtaText}>프로젝트 일정이나 견적이 궁금하세요?</p>
              <Link href="/contact" className={styles.asideCtaBtn}>
                상담 문의하기 <span aria-hidden="true">→</span>
              </Link>
            </div>
          </aside>
        </div>
  );
}
