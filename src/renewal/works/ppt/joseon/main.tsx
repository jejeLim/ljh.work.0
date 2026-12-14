// 조선글로벌 회사소개서 PPT 디자인 — 작업 상세 (Figma: Detail — ppt/01 조선글로벌 회사소개서)
import { imagesOf, renderDetail, toolIcons } from '../../../detail/ProjectDetail'

const img = imagesOf('ppt-joseon')
const slides = Array.from({ length: 18 }, (_, i) => ({ image: img(`slide-${String(i + 1).padStart(2, '0')}`) }))

renderDetail({
  href: 'works/ppt/joseon/',
  category: 'PPT DESIGN',
  title: ['조선글로벌 회사소개서', 'PPT 디자인'],
  summary: '뷰티 브랜드 개발 · 해외 독점 유통 기업 조선글로벌의 회사소개서 PPT 디자인. 기업 개요부터 사업 모델, 브랜드 포트폴리오, 글로벌 실적, 전략적 파트너십까지 18장 구성의 덱을 레드와 아이보리 톤의 에디토리얼 레이아웃으로 디자인했습니다.',
  tags: ['PPT디자인', '회사소개서', '프레젠테이션', '에디토리얼'],
  info: { client: '조선글로벌', role: 'PPT 디자인', scope: '회사소개서 · 18p', contribution: 100, tools: toolIcons('figma', 'powerpoint') },
  keyVisual: img('key-visual'),
  overview: {
    text: '브랜드 개발, 책임판매, 해외 독점 유통까지 이어지는 조선글로벌의 사업 구조를 한 흐름으로 읽히도록 18장의 스토리라인을 구성했습니다. 세리프 영문 타이포와 레드 · 아이보리 · 블랙의 절제된 컬러, 넓은 여백으로 뷰티 비즈니스에 어울리는 고급스러운 에디토리얼 톤을 만들었습니다.',
    points: [
      { title: '에디토리얼 레이아웃', desc: '세리프 타이포 · 넓은 여백' },
      { title: '컬러 시스템', desc: '레드 · 아이보리 · 블랙 3톤' },
      { title: '18p 스토리라인', desc: '개요 → 사업 → 브랜드 → 실적' },
    ],
  },
  sections: [{ kind: 'block', title: 'Slides', desc: '회사소개서 18p 전체. 표지부터 기업 개요, 사업 모델, 브랜드 포트폴리오, 글로벌 실적, 파트너십까지.', cols: 3, colsMo: 1, shots: slides }],
  colors: [
    { name: 'Primary', hex: '#D01822' },
    { name: 'Deep Red', hex: '#96161C' },
    { name: 'Ivory', hex: '#F9F5F2' },
    { name: 'Black', hex: '#131112' },
    { name: 'Text', hex: '#1D1D1D' },
  ],
  typeface: ['Cormorant Garamond · Bodoni Moda', 'Noto Sans KR'],
})
