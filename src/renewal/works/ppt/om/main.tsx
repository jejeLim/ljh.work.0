// IT 운영유지보수(O&M) 효율화 및 고도화 전략 — 작업 상세 (Figma: Detail — ppt/05 IT 운영유지보수(O&M) 효율화 및 고도화 전략)
import { imagesOf, renderDetail, toolIcons } from '../../../detail/ProjectDetail'

const img = imagesOf('ppt-om')
const slides = Array.from({ length: 6 }, (_, i) => ({ image: img(`slide-${String(i + 1).padStart(2, '0')}`) }))

renderDetail({
  href: 'works/ppt/om/',
  category: 'PPT DESIGN',
  title: ['IT 운영유지보수(O&M)', '효율화 및 고도화 전략'],
  summary: '멀티 벤더 서비스와 AIOps를 통한 IT 운영 혁신 전략 보고서 PPT 디자인. 기술 트렌드, AS-IS 현황과 문제점, TO-BE 운영 전략 방향, 추진 방향, 우선순위 맵까지 6장으로 전략의 흐름을 한눈에 볼 수 있게 디자인했습니다.',
  tags: ['PPT디자인', '전략보고서', 'O&M', 'AIOps'],
  info: { client: '아이엔소프트', role: 'PPT 디자인', scope: '전략 보고서 · 6p', contribution: 100, tools: toolIcons('figma', 'powerpoint') },
  keyVisual: img('key-visual'),
  overview: {
    text: '경영진이 짧은 시간 안에 전략을 판단할 수 있도록 트렌드 → 현황 → 방향 → 추진 → 우선순위 순서로 6장의 흐름을 설계했습니다. 사후 처리에서 데이터 기반 예측으로 넘어가는 단계 그래픽, 계층형 플랫폼 구조도, 우선순위 맵을 네이비 · 블루 톤의 카드 레이아웃으로 정리했습니다.',
    points: [
      { title: '단계형 전략 그래픽', desc: '사후 처리 → 예방 → 데이터 기반 예측' },
      { title: '구조도 시각화', desc: '3계층 지능형 통합 플랫폼(SIAM)' },
      { title: '6p 전략 보고서', desc: '트렌드 → 현황 → 방향 → 우선순위' },
    ],
  },
  sections: [{ kind: 'block', title: 'Slides', desc: '보고서 6p 전체. 표지부터 기술 트렌드, AS-IS, TO-BE, 추진 방향, 우선순위 맵까지.', cols: 3, colsMo: 1, shots: slides }],
  colors: [
    { name: 'Primary', hex: '#1F5FD6' },
    { name: 'Navy', hex: '#1B2A4A' },
    { name: 'Sky', hex: '#6CB8F0' },
    { name: 'Light', hex: '#F3F6FA' },
    { name: 'Point', hex: '#E84A4A' },
  ],
})
