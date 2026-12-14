// 방위사업청 공공 전자조달 앱 퍼블리싱 · 프론트엔드 개발 — 작업 상세 (Figma: Detail — app/03 방위사업청 공공 전자조달 앱 퍼블리싱 · 프론트엔드 개발)
import { imagesOf, renderDetail, toolIcons } from '../../../detail/ProjectDetail'

const img = imagesOf('app-d2b')

renderDetail({
  href: 'works/app/d2b/',
  category: 'APP PLANNING & DESIGN',
  title: ['방위사업청 공공 전자조달 앱', '퍼블리싱 · 프론트엔드 개발'],
  summary: '국방전자조달시스템(D2B) 모바일 앱의 웹 퍼블리싱과 프론트엔드 개발. 빠른조달검색과 통합검색, 입찰 · 계약 업무 메뉴, 마이페이지의 진행업무 현황과 업무 캘린더까지 디자인 시안을 실제로 동작하는 모바일 화면으로 구현했습니다.',
  tags: ['웹퍼블리싱', '프론트엔드', '공공기관', '전자조달'],
  info: { client: '방위사업청', role: '웹 퍼블리싱 · 프론트엔드 개발', scope: '모바일 앱', contribution: 50, tools: toolIcons('react', 'typescript', 'nextjs', 'scss') },
  keyVisual: img('key-visual'),
  overview: {
    text: 'PC 중심이던 국방전자조달 업무를 모바일에서도 이어갈 수 있도록 디자인 시안을 바탕으로 앱 화면을 퍼블리싱하고 프론트엔드를 개발했습니다. 공통 컴포넌트와 HTML 적용 가이드를 기준으로 메인, 통합검색, 전체메뉴, 마이페이지 등 주요 화면을 구현하고, 검색 · 필터 · 정렬 같은 인터랙션이 실제로 동작하도록 만들었습니다.',
    points: [
      { title: '빠른조달검색', desc: '공고명 · G2B 공고번호로 바로 검색' },
      { title: '통합검색', desc: '자동완성 · 검색필터 · 정렬' },
      { title: '업무 현황 한눈에', desc: '진행업무 건수와 업무 캘린더' },
    ],
  },
  sections: [
    {
      kind: 'block',
      title: 'Main',
      desc: '앱 주요 화면 구성. 스플래시부터 통합검색, 메인, 검색결과, 마이페이지까지.',
      shots: [{ image: img('main') }],
      width: 1920,
      tone: '#FFFFFF',
    },
    {
      kind: 'block',
      title: 'Screens',
      desc: '앱 메인과 주요 기능 화면.',
      center: true,
      cols: 2,
      width: 1680,
      shots: [
        { label: '스플래시 · 메인 · 통합검색', image: img('card-1') },
        { label: '검색결과 · 전체메뉴 · 마이페이지', image: img('card-2') },
      ],
    },
    // 긴 스크롤 화면 흐름 (설명 글까지 시안 한 장)
    { kind: 'mock', rows: [[img('flow')]], tone: '#FFFFFF' },
  ],
  colors: [
    { name: 'Primary', hex: '#0054E9' },
    { name: 'Navy', hex: '#0F316E' },
    { name: 'Light', hex: '#ECF1FA' },
    { name: 'Point', hex: '#FF3B00' },
    { name: 'Text', hex: '#1D1D1D' },
  ],
})
