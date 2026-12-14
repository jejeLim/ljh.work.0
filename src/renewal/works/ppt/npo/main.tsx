// NPO 기반 Cloud 운영 혁신 AX 제언 PPT 디자인 — 작업 상세 (Figma: Detail — ppt/03 NPO 기반 Cloud 운영 혁신 AX 제언)
import { imagesOf, renderDetail, toolIcons } from '../../../detail/ProjectDetail'

const img = imagesOf('ppt-npo')
const slides = Array.from({ length: 13 }, (_, i) => ({ image: img(`slide-${String(i + 1).padStart(2, '0')}`) }))

renderDetail({
  href: 'works/ppt/npo/',
  category: 'PPT DESIGN',
  title: ['NPO 기반 Cloud 운영 혁신', 'AX 제언 PPT 디자인'],
  summary: 'SK브로드밴드 대상 AI Incident Assistant 도입 제언서 PPT 디자인. NPO 정의부터 장애 대응의 문제, 해결 방안, 기대 효과와 ROI, PoC 전략, To-Be 아키텍처, RAG 거버넌스, 데이터 준비 전략까지 13장 구성의 기술 제안 덱을 디자인했습니다.',
  tags: ['PPT디자인', '제안서', 'AX', 'AIOps'],
  info: { client: 'SK브로드밴드', role: 'PPT 디자인', scope: '기술 제안서 · 13p', contribution: 100, tools: toolIcons('figma', 'powerpoint') },
  keyVisual: img('key-visual'),
  overview: {
    text: '복잡한 AIOps · RAG 개념을 의사결정자가 빠르게 이해할 수 있도록 문제 → 해결 → 효과 → 실행 계획 순서로 13장의 흐름을 구성했습니다. AS-IS 타임라인, 단계별 프로세스 카드, ROI 산식, 4주 PoC 일정표, 아키텍처 다이어그램과 리스크 매트릭스를 일관된 화이트 · 블루 그리드 위에 정리했습니다.',
    points: [
      { title: '다이어그램 중심 구성', desc: '프로세스 · 아키텍처 · 매트릭스' },
      { title: '의사결정 흐름', desc: '문제 → 해결 → 효과 → PoC' },
      { title: '13p 기술 제안', desc: 'ROI 산식 · 4주 PoC 플랜' },
    ],
  },
  sections: [{ kind: 'block', title: 'Slides', desc: '제안서 13p 전체. 표지부터 NPO 정의, 문제와 해결 방안, ROI, PoC 전략, 아키텍처, 거버넌스, 데이터 전략까지.', cols: 3, colsMo: 1, shots: slides }],
  colors: [
    { name: 'Primary', hex: '#1F5FD6' },
    { name: 'Point', hex: '#E8452C' },
    { name: 'Success', hex: '#1FA55B' },
    { name: 'Light', hex: '#F2F4F7' },
    { name: 'Text', hex: '#111111' },
  ],
})
