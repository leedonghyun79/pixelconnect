import PlanCards from '@/components/PlanCards/PlanCards';
import WaveText from '@/components/common/WaveText/WaveText';
import styles from './Pricing.module.css';

/** 서비스 페이지 요금제 — 카드는 메인과 같은 PlanCards 사용 */
export default function Pricing() {
  return (
    <section className={styles.section} id="pricing" aria-labelledby="pricing-title">
      <div className={styles.container}>
        <div className={styles.header}>
          <WaveText id="pricing-title" className={styles.title}>어떤 서비스가 필요하신가요?</WaveText>
          <WaveText as="p" className={styles.sub}>합리적인 비용으로 브랜드에 꼭 맞는 홈페이지를 만듭니다.</WaveText>
        </div>
        <PlanCards />
        <p className={styles.note}>호스팅·도메인 비용 별도</p>
      </div>
    </section>
  );
}
