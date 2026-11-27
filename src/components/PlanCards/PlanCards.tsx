import Link from 'next/link';
import { ArrowUpRight, Check } from 'lucide-react';
import { plans } from '@/data/pricing';
import Reveal from '@/components/common/Reveal/Reveal';
import styles from './PlanCards.module.css';

/** 요금제 카드 4개 — 메인 '필요에 맞는 제작 플랜'과 서비스 페이지 요금제가 함께 쓴다 */
export default function PlanCards() {
  return (
    <div className={styles.plans}>
      {plans.map((plan, i) => (
        <Reveal key={plan.tier} delay={i * 0.12} className={styles.cell}>
          <article className={`${styles.plan} ${plan.popular ? styles.featuredPlan : ''}`}>
            <div className={styles.planTop}><p>{plan.tier}</p>{plan.popular && <span>추천</span>}</div>
            <h3>{plan.label}</h3>
            <p className={styles.price}>
              {plan.price !== null
                ? <><strong>{(plan.price / 10000).toLocaleString('ko-KR')}</strong>만 원<span>부터</span></>
                : <strong className={styles.customPrice}>별도 협의</strong>}
            </p>
            <dl className={styles.planDetails}>
              <div><dt>구성</dt><dd>{plan.pages}</dd></div>
              <div><dt>기간</dt><dd>{plan.duration}</dd></div>
              <div><dt>수정</dt><dd>{plan.revisions}</dd></div>
            </dl>
            <ul className={styles.features} aria-label={`${plan.tier} 제공 범위`}>
              {plan.includes && <li><Check size={15} strokeWidth={2.2} aria-hidden="true" />{plan.includes} 포함</li>}
              {plan.features.map(f => (
                <li key={f.text} className={f.highlight ? styles.featureHighlight : undefined}>
                  <Check size={15} strokeWidth={2.2} aria-hidden="true" />{f.text}
                </li>
              ))}
            </ul>
            <Link href="/contact" className={styles.planButton} aria-label={`${plan.tier} 플랜 문의하기`}>
              {plan.cta}<ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
