import type { Metadata } from 'next';
import PageTitleBanner from '@/components/PageTitleBanner/PageTitleBanner';
import ContactForm from './_components/ContactForm/ContactForm';

export const metadata: Metadata = {
  title: '홈페이지 제작 상담·견적 문의 | 픽셀커넥트',
  description: '홈페이지 제작, 유지보수에 대해 궁금한 점이 있으신가요? 부담 없이 무료 상담을 신청해보세요.',
  alternates: { canonical: 'https://pixelconnect.co.kr/contact' },
};

export default function ContactPage() {
  return (
    <main>
      <PageTitleBanner
        eyebrow="LET’S CONNECT"
        title="다음 이야기를 함께 시작해요."
        sub="부담 없이 먼저 물어보세요. 견적만 확인해도 괜찮습니다. 평균 1시간 이내 회신드립니다."
        breadcrumb="문의하기"
      />

      <ContactForm />
    </main>
  );
}
