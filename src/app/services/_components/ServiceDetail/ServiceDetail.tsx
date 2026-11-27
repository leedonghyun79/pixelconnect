import { Check } from 'lucide-react';
import SculptedIcon from '@/components/SculptedIcon/SculptedIcon';
import Reveal from '@/components/common/Reveal/Reveal';
import WaveText from '@/components/common/WaveText/WaveText';
import styles from './ServiceDetail.module.css';

const services = [
  { icon: 'website', title: '브랜드를 가장 잘 보여주는 웹사이트', desc: '브랜드의 이야기가 첫인상부터 전해지도록. 콘텐츠의 흐름과 디자인, 반응형 화면까지 하나의 경험으로 설계합니다.', features: ['브랜드 맞춤 디자인', '반응형 레이아웃', '기본 SEO', '로딩 속도 최적화'] },
  { icon: 'development', title: '비즈니스에 맞춰 작동하는 기능', desc: '예약부터 관리자 페이지, 외부 API 연동까지. 정형화된 틀에 맞추기 어려웠던 요구사항을 직접 개발합니다.', features: ['맞춤 기능 개발', '관리자 페이지', '외부 API 연동', '데이터베이스 설계'] },
  { icon: 'landing', title: '관심을 다음 행동으로 잇는 페이지', desc: '광고의 메시지와 방문자의 기대를 연결합니다. 핵심을 전하는 콘텐츠와 명확한 문의 동선으로 랜딩페이지를 만듭니다.', features: ['전환을 고려한 구조', '광고 연계 설계', '명확한 CTA', '모바일 최적화'] },
  { icon: 'care', title: '오픈 이후에도 이어지는 파트너십', desc: '텍스트 하나의 수정부터 기능 점검까지. 런칭 이후에도 사이트가 안정적으로 운영되도록 함께 관리합니다.', features: ['텍스트·이미지 수정', '기능 오류 처리', '정기 점검', '운영 상담'] },
] as const;

export default function ServiceDetail() {
  return (
    <section className={styles.section} aria-labelledby="services-title">
      <div className={styles.container}>
        <div className={styles.header}><WaveText id="services-title">제공 서비스</WaveText><p className={styles.headerSub}>브랜드 사이트부터 운영 관리까지, 필요한 만큼 맡기실 수 있습니다.</p></div>
        <div className={styles.grid}>
          {services.map(({ icon, ...service }, i) => (
            <Reveal key={service.title} delay={(i % 2) * 0.18} className={styles.cell}>
              <article className={styles.card}>
                <SculptedIcon kind={icon} size={72} className={styles.icon} />
                <h3 className={styles.title}>{service.title}</h3>
                <p className={styles.desc}>{service.desc}</p>
                <ul className={styles.features}>
                  {service.features.map(feature => (
                    <li key={feature}><Check size={16} strokeWidth={2.2} aria-hidden="true" />{feature}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
