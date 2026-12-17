export interface PortfolioProject {
  slug: string;
  title: string;
  category: string;
  img: string;
  images: string[];
  /** 모바일 화면 스크린샷. 없으면 상세페이지에서 Mobile 탭이 비활성화됨 */
  mobileImg?: string;
  summary: string;
  overview: string;
  period: string;
  role: string;
  /** 실제 운영 중인 사이트 URL. 없으면 상세페이지에 "홈페이지 보기" 버튼이 표시되지 않음 */
  url?: string;
}

export const portfolioProjects: PortfolioProject[] = [
  {
    slug: 'novaint',
    title: 'NOVAINT 인테리어',
    category: '인테리어',
    img: '/portfolio_img/NOVAINT_썸네일.webp',
    images: ['/portfolio_img/pc_NOVAINT.webp'],
    mobileImg: '/portfolio_img/mo_NOVAINT.webp',
    url: 'https://novaint.imweb.me/',
    summary: '공간의 완성도를 보여주는 인테리어 시공 브랜드 홈페이지.',
    overview:
      '시공 사례와 브랜드의 전문성을 한눈에 전달하는 데 집중한 인테리어 홈페이지입니다. 큰 이미지 중심 레이아웃으로 시공 퀄리티를 그대로 보여주고, 상담 문의로 자연스럽게 이어지도록 구성했습니다.',
    period: '2025',
    role: '기획 · 디자인 · 개발',
  },
  {
    slug: 'lineo',
    title: 'LINEO 기업 사이트',
    category: '기업 사이트',
    img: '/portfolio_img/기업사이트_썸네일_목업.webp',
    images: ['/portfolio_img/기업사이트_pc.webp'],
    mobileImg: '/portfolio_img/기업사이트_모바일.webp',
    url: 'https://buss.imweb.me/',
    summary: '신뢰감 있는 첫인상이 필요한 기업을 위한 브랜드 사이트.',
    overview:
      '기업의 사업 영역과 비전을 명확하게 전달하는 것을 목표로 한 기업 홈페이지입니다. 정돈된 레이아웃과 톤으로 첫 방문에서부터 신뢰를 주고, 담당자 문의로 이어지는 흐름을 설계했습니다.',
    period: '2025',
    role: '기획 · 디자인 · 개발',
  },
  {
    slug: 'rieneo',
    title: '리엔오 건물 관리',
    category: '금융 · 자산관리',
    img: '/portfolio_img/리엔오_썸네일_목업.webp',
    images: ['/portfolio_img/리엔오%20기업%20사이트_pc.webp'],
    mobileImg: '/portfolio_img/리엔오_모바일_캡처.webp',
    url: 'https://lnoh.co.kr/',
    summary: '건물 종합 관리부터 호텔 운영까지, 사업 영역을 한눈에 보여주는 기업 홈페이지.',
    overview:
      '건물 종합 관리, 공간 가이드, 건물 관리, 호텔 토탈 서비스까지 흩어져 있던 사업 영역을 하나의 흐름으로 정리했습니다. 분야별로 서비스를 나눠 보여주고 호텔·상업시설 실적을 함께 배치해, 부동산 소유자와 운영사가 신뢰를 갖고 문의할 수 있도록 설계했습니다.',
    period: '2025',
    role: '기획 · 디자인 · 개발',
  },
  {
    slug: 'dreamdive',
    title: '드림다이브 스쿠버다이빙',
    category: '레저 · 스포츠',
    img: '/portfolio_img/드림다이브_썸네일_목업.webp',
    images: ['/portfolio_img/드림다이브_pc_캡처.webp'],
    summary: '체험의 설렘을 그대로 전달하는 스쿠버다이빙 스쿨 홈페이지.',
    overview:
      '바닷속 체험이 주는 설렘과 전문 강사진의 신뢰도를 함께 전달하는 데 집중한 레저 브랜드 홈페이지입니다. 생생한 이미지와 프로그램 안내로 예약 문의까지 자연스럽게 연결됩니다.',
    period: '2025',
    role: '기획 · 디자인 · 개발',
  },
  {
    slug: 'protex',
    title: '한국정밀운송 특수화물',
    category: '물류 · 운송',
    img: '/portfolio_img/운송_v2_썸네일_목업.webp',
    images: ['/portfolio_img/운송_v2_pc.webp'],
    mobileImg: '/portfolio_img/운송_v2_모바일.webp',
    url: 'https://freight2.netlify.app/',
    summary: '전문성과 안전성을 강조한 특수화물 운송 기업 홈페이지.',
    overview:
      '일반 화물과 다른 특수화물 운송의 전문성을 강조해야 하는 프로젝트였습니다. 운송 역량과 안전 관리 체계를 명확히 전달해, 실무 담당자가 바로 견적 문의를 남길 수 있도록 설계했습니다.',
    period: '2025',
    role: '기획 · 디자인 · 개발',
  },
  {
    slug: 'dawnlight',
    title: '새벽빛 청소',
    category: '청소 · 생활 서비스',
    img: '/portfolio_img/새벽빛청소_썸네일_목업.webp',
    images: ['/portfolio_img/새벽빛청소_pc.webp'],
    mobileImg: '/portfolio_img/새벽빛청소_모바일.webp',
    url: 'https://dawnlight-cleaning-35pb.vercel.app/',
    summary: '맡기기 전의 걱정을 먼저 풀어주는 청소 서비스 홈페이지 데모.',
    overview:
      '청소 업체를 위한 가상 브랜드 데모 사이트입니다. 추가 비용이나 파손처럼 맡기기 전에 드는 걱정을 현장 견적, 검수, A/S, 보상 기준으로 먼저 풀어주고, 작업 사례마다 공간 면적과 작업 기간을 함께 보여줍니다. 서비스와 사례, 후기를 살펴본 뒤 견적 문의로 자연스럽게 이어지도록 구성했습니다.',
    period: '2026',
    role: '기획 · 디자인 · 개발',
  },
];

export function getPortfolioProject(slug: string) {
  return portfolioProjects.find(p => p.slug === slug);
}
