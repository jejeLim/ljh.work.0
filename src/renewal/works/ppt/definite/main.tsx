// 디피니트 회사소개서 PPT 리디자인 — 작업 상세 (Figma: Detail — ppt/02 디피니트 회사소개서)
import { imagesOf, renderDetail, toolIcons } from '../../../detail/ProjectDetail'

const img = imagesOf('ppt-definite')
const slides = Array.from({ length: 9 }, (_, i) => ({ image: img(`slide-${String(i + 1).padStart(2, '0')}`) }))

renderDetail({
  href: 'works/ppt/definite/',
  category: 'PPT DESIGN',
  title: ['디피니트 회사소개서', 'PPT 리디자인'],
  summary: '제조 AI 플랫폼 DARVIS를 서비스하는 디피니트의 회사소개서 PPT 리디자인. 클라이언트의 리디자인 요청서를 바탕으로 회사 연혁과 주요 수치, 제조 현장의 문제, DARVIS 솔루션과 고객 성과, 도입 상담까지 9장을 데이터 중심의 블루 톤 레이아웃으로 정리했습니다.',
  tags: ['PPT디자인', '회사소개서', '리디자인', 'B2B SaaS'],
  info: { client: '디피니트', role: 'PPT 리디자인', scope: '회사소개서 · 9p', contribution: 100, tools: toolIcons('figma', 'powerpoint') },
  keyVisual: img('key-visual'),
  overview: {
    text: '흩어진 제조 데이터를 연결해 판단으로 이어지게 한다는 DARVIS의 메시지가 9장 안에서 한 흐름으로 읽히도록 문제 → 솔루션 → 성과 → 상담 순서로 스토리라인을 재구성했습니다. 핵심 수치와 타임라인, 고객사 로고 월, 실제 제품 화면을 슬라이드에 배치해 B2B 고객이 빠르게 이해할 수 있게 디자인했습니다.',
    points: [
      { title: '데이터 중심 레이아웃', desc: '핵심 수치 · 타임라인 · 로고 월' },
      { title: '제품 화면 활용', desc: 'DARVIS UI를 슬라이드에 직접 배치' },
      { title: '9p 스토리라인', desc: '문제 → 솔루션 → 성과 → 상담' },
    ],
  },
  sections: [{ kind: 'block', title: 'Slides', desc: '회사소개서 9p 전체. 표지부터 회사 연혁, 현장의 문제, DARVIS 솔루션, 고객 성과, 도입 상담까지.', cols: 3, colsMo: 1, shots: slides }],
  colors: [
    { name: 'Primary', hex: '#2663E8' },
    { name: 'Navy', hex: '#13335C' },
    { name: 'Light Blue', hex: '#E8F3F9' },
    { name: 'White', hex: '#FCFDFF' },
    { name: 'Text', hex: '#1A1F2E' },
  ],
})
