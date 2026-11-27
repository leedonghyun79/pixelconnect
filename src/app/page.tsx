import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Plus } from 'lucide-react';
import Hero from './_components/Hero/Hero';
import Process from './_components/Process/Process';
import Reveal from '@/components/common/Reveal/Reveal';
import PlanCards from '@/components/PlanCards/PlanCards';
import WaveText from '@/components/common/WaveText/WaveText';
import FaqAccordion from './_components/FaqAccordion/FaqAccordion';
import SculptedIcon from '@/components/SculptedIcon/SculptedIcon';
import FinalCTA from '@/components/FinalCTA/FinalCTA';
import PortfolioCard from '@/components/Portfolio/PortfolioCard';
import { portfolioProjects } from '@/data/portfolio';
import { faqJsonLd } from '@/data/faq';
import styles from './page.module.css';

export const metadata: Metadata = {
  alternates: {
    canonical: 'https://pixelconnect.co.kr',
    types: { 'application/rss+xml': [{ url: '/feed.xml', title: '픽셀커넥트 칼럼' }] },
  },
};

const services = [
  { icon: 'planning', title: '기획', description: '목표와 고객에 맞는 구조를 설계합니다.' },
  { icon: 'design', title: '디자인', description: '브랜드의 강점을 직관적으로 보여줍니다.' },
  { icon: 'development', title: '개발', description: '빠르고 안정적인 웹사이트를 구현합니다.' },
] as const;

export default function Home() {
  const projects = portfolioProjects.filter(p => p.slug !== 'dreamdive').slice(0, 4);
  return (
    <main className={styles.home}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Hero />
      <div className={styles.disciplines} aria-label="전문 분야">
        <div className={styles.disciplinesTrack}>
          {[0, 1].map(copy => (
            <div key={copy} className={styles.disciplinesGroup} aria-hidden={copy === 1 ? true : undefined}>
              {['STRATEGY', 'DESIGN', 'DEVELOPMENT', 'CONNECTION'].map(keyword => (
                <span key={keyword}>{keyword}<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 1C10.5 7.5 7.5 10.5 1 12c6.5 1.5 9.5 4.5 11 11 1.5-6.5 4.5-9.5 11-11-6.5-1.5-9.5-4.5-11-11Z" /></svg></span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className={styles.section} id="portfolio" aria-labelledby="work-title">
        <div className={styles.container}>
          <div className={styles.sectionHead}>
            <div><WaveText id="work-title">함께 만든 브랜드들</WaveText><WaveText as="p" className={styles.sectionDescription}>다양한 업종의 브랜드와 함께 만든 홈페이지입니다.</WaveText></div>
            <Link href="/portfolio" className={styles.textLink}>전체 프로젝트 <Plus size={16} aria-hidden="true" /></Link>
          </div>
          <div className={styles.projectGrid}>
            {projects.map((project, i) => (
              <Reveal key={project.slug} delay={(i % 2) * 0.18} className={styles.cell}><PortfolioCard project={project} /></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.about}`} aria-labelledby="about-title">
        <div className={styles.container}>
          <div className={styles.sectionHead}>
            <div><WaveText id="about-title">{'기획부터 개발까지,\n직접 맡아 완성합니다.'}</WaveText><WaveText as="p" className={styles.sectionDescription}>필요한 과정을 한곳에서 끊김 없이 이어서 진행합니다.</WaveText></div>
            <Link href="/services" className={styles.textLink}>서비스 보기 <Plus size={16} aria-hidden="true" /></Link>
          </div>
          <div className={styles.services}>
            {services.map(({ icon, ...service }, i) => (
              <Reveal key={service.title} delay={i * 0.15} className={styles.cell}><article className={styles.service}>
                <SculptedIcon kind={icon} size={96} className={styles.serviceIcon} /><div><h3>{service.title}</h3><p className={styles.serviceDescription}>{service.description}</p></div>
              </article></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.process}`} id="process" aria-labelledby="process-title">
        <div className={styles.container}>
          <div className={styles.sectionHead}><div><WaveText id="process-title">어떻게 진행되나요?</WaveText><WaveText as="p" className={styles.sectionDescription}>상담부터 오픈까지, 네 단계로 진행합니다.</WaveText></div></div>
          <Process />
        </div>
      </section>

      <section className={`${styles.section} ${styles.pricing}`} id="pricing" aria-labelledby="pricing-title">
        <div className={styles.container}>
          <div className={styles.sectionHead}><div><WaveText id="pricing-title">필요에 맞는 제작 플랜</WaveText><WaveText as="p" className={styles.sectionDescription}>규모와 목적에 맞춰 고르시고, 정확한 견적은 상담 후 안내드립니다.</WaveText></div><Link href="/services#pricing" className={styles.textLink}>플랜 상세 보기 <ArrowUpRight size={18} aria-hidden="true" /></Link></div>
          <PlanCards />
          <div className={styles.sectionFoot}><p className={styles.priceNote}>호스팅·도메인 비용 별도</p></div>
        </div>
      </section>

      <section className={styles.section} id="faq" aria-labelledby="faq-title">
        <div className={styles.container}>
          <div className={styles.sectionHead}><div><WaveText id="faq-title">자주 묻는 질문</WaveText><WaveText as="p" className={styles.sectionDescription}>상담 전에 많이 물어보시는 내용을 모았습니다.</WaveText></div></div>
          <Reveal><FaqAccordion /></Reveal>
        </div>
      </section>

      <FinalCTA />
    </main>
  );
}
