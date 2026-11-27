import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { portfolioProjects, getPortfolioProject } from '@/data/portfolio';
import DeviceViewer from './_components/DeviceViewer/DeviceViewer';
import FinalCTA from '@/components/FinalCTA/FinalCTA';
import Reveal from '@/components/common/Reveal/Reveal';
import styles from './page.module.css';

export function generateStaticParams() {
  return portfolioProjects.map(p => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getPortfolioProject(slug);
  if (!project) return { title: '프로젝트를 찾을 수 없습니다 | 픽셀커넥트' };
  const title = `${project.title} | 픽셀커넥트 포트폴리오`;
  return {
    title,
    description: project.summary,
    alternates: { canonical: `https://pixelconnect.co.kr/portfolio/${project.slug}` },
    openGraph: {
      type: 'article',
      title,
      description: project.summary,
      images: [{ url: project.img }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: project.summary,
      images: [project.img],
    },
  };
}

export default async function PortfolioDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getPortfolioProject(slug);
  if (!project) notFound();

  const [coverImg, ...galleryImages] = project.images;

  return (
    <main className={styles.main}>
      <article className={styles.article}>
        <div className={styles.breadcrumb}>
          <Link href="/">홈</Link>
          <span className={styles.breadcrumbSep}>›</span>
          <Link href="/portfolio">포트폴리오</Link>
          <span className={styles.breadcrumbSep}>›</span>
          <span>{project.title}</span>
        </div>

        <header className={styles.header}>
          <div className={styles.category}>{project.category}</div>
          <h1 className={styles.title}>{project.title}</h1>

        </header>

        <p className={styles.overview}>{project.overview}</p>

        <DeviceViewer
          title={project.title}
          thumbImg={project.img}
          meta={
            <div className={styles.metaRow}>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>카테고리</span>
                <span className={styles.metaValue}>{project.category}</span>
              </div>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>진행 기간</span>
                <span className={styles.metaValue}>{project.period}</span>
              </div>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>작업 범위</span>
                <span className={styles.metaValue}>{project.role}</span>
              </div>

              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.visitBtn}
                >
                  홈페이지 확인하기
                </a>
              )}
            </div>
          }
          pcImg={coverImg}
          mobileImg={project.mobileImg}
          notice={
            <p className={styles.notice}>
              사이트 오픈 이후 운영 과정에서 일부 디자인이 수정될 수 있습니다.
              <br />
              완성된 디자인은 본 포트폴리오에 게재된 이미지를 기준으로 확인해 주세요.
            </p>
          }
        />

        {galleryImages.length > 0 && (
          <div className={styles.gallery}>
            {galleryImages.map((img, i) => (
              <Reveal key={i} className={styles.galleryImg}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img} alt={`${project.title} 이미지 ${i + 2}`} className={styles.coverImg} />
              </Reveal>
            ))}
          </div>
        )}

        <div className={styles.footer}>
          <div className={styles.footerInner}>
            <p>다른 브랜드의 이야기도 만나보세요.</p>
            <Link href="/portfolio" className={styles.backBtn}>전체 프로젝트 보기</Link>
          </div>
        </div>
      </article>
      <FinalCTA />
    </main>
  );
}
