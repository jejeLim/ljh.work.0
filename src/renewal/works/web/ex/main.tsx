// 한국도로공사 중소기업기술마켓 — 작업 상세 (Figma: Detail — web/04 한국도로공사 중소기업기술마켓)
import { imagesOf, renderDetail, toolIcons } from '../../../detail/ProjectDetail'

const img = imagesOf('web-ex')

renderDetail({
  href: 'works/web/ex/',
  category: 'WEB DESIGN & PUBLISHING',
  title: ['한국도로공사', '중소기업기술마켓'],
  summary: '메인, 기술마켓 소개, 인증 기술(제품) 목록·상세, 기관 공모, 기업 지원까지 공공 기술거래 플랫폼 화면을 PC 1920 · Tablet 800 · MO 375 세 해상도에 맞춰 반응형으로 퍼블리싱했습니다.',
  tags: ['반응형웹', '퍼블리싱', '공공플랫폼'],
  info: { client: '한국도로공사', role: '반응형 웹 퍼블리싱', scope: 'PC · Tablet · MO', contribution: 100, tools: toolIcons('html5', 'css3', 'javascript', 'vscode') },
  keyVisual: img('key-visual'),
  overview: {
    text: '중소기업의 혁신 기술을 공공기관에 연결하는 기술거래 플랫폼입니다. 메인부터 기술마켓 소개, 인증 기술 목록·상세, 기관 공모, 기업 지원 화면까지 세 가지 해상도에 맞춰 반응형으로 퍼블리싱했습니다.',
    points: [
      { title: '3개 해상도 대응', desc: 'PC 1920 · Tablet 800 · MO 375' },
      { title: '데이터 중심 화면', desc: '인증 기술 목록 · 상세 · 공모 게시판' },
      { title: '공공 웹 접근성', desc: '명확한 위계와 표 구조로 정보 정리' },
    ],
  },
  sections: [
    {
      kind: 'block',
      title: 'Main',
      desc: '메인 화면 전체. AI 전용관 배너부터 기술마켓 현황, 신청 내역, 관심 정보까지.',
      shots: [{ image: img('main') }],
      width: 1440,
      tone: '#27343F',
      dark: true,
    },
    { kind: 'mock', rows: [[img('mock')]] },
    {
      kind: 'block',
      title: 'Sub pages',
      desc: '기술마켓 소개, 인증 기술 목록 · 상세, 기관 공모, 기업 지원 서브 화면.',
      cols: 3,
      shots: [
        { label: '기술마켓 소개', image: img('sub-1') },
        { label: '인증 기술 목록', image: img('sub-2') },
        { label: '인증 기술 상세', image: img('sub-3') },
        { label: '기관 공모', image: img('sub-4') },
        { label: '기업 지원', image: img('sub-5') },
      ],
    },
  ],
  colors: [
    { name: 'Point', hex: '#07A5D5' },
    { name: 'Navy', hex: '#101888' },
    { name: 'Dark', hex: '#203850' },
    { name: 'Light', hex: '#EEF4F8' },
    { name: 'Text', hex: '#111111' },
  ],
})
