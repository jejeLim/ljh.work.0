// IT 업계의 AI 활용과 하네스 엔지니어링 — 작업 상세 (Figma: Detail — ppt/04 IT 업계의 AI 활용과 하네스 엔지니어링)
import { imagesOf, renderDetail, toolIcons } from '../../../detail/ProjectDetail'

const img = imagesOf('ppt-harness')
const slides = Array.from({ length: 23 }, (_, i) => ({ image: img(`slide-${String(i + 1).padStart(2, '0')}`) }))

renderDetail({
  href: 'works/ppt/harness/',
  category: 'PPT DESIGN',
  title: ['IT 업계의 AI 활용과', '하네스 엔지니어링'],
  summary: 'IT 업계에서 검증된 AI 활용 방식을 하네스 엔지니어링에 적용하는 방안을 정리한 23장 분량의 보고서 PPT 디자인. AI 활용 개관부터 업무별 활용 예시, 하네스 엔지니어링 이해, 적용 방법, 도입 전략과 전망까지 6개 챕터로 구성했습니다.',
  tags: ['PPT디자인', '보고서', 'AI', '하네스엔지니어링'],
  info: { client: '아이엔소프트', role: 'PPT 디자인', scope: '보고서 · 23p', contribution: 100, tools: toolIcons('figma', 'powerpoint') },
  keyVisual: img('key-visual'),
  overview: {
    text: '텍스트 분량이 많은 23장의 보고서를 끝까지 읽히도록 Ⅰ~Ⅵ 챕터 체계와 반복 가능한 페이지 템플릿을 설계했습니다. 활용 업무 ↔ 하네스 적용 예시를 나란히 비교하는 2단 체크 리스트, 단계별 도입 로드맵, 6가지 기대 이점 카드를 블루 · 민트 톤의 일관된 그리드로 정리했습니다.',
    points: [
      { title: '챕터 템플릿 시스템', desc: '6개 챕터 · 반복 가능한 레이아웃' },
      { title: '비교형 정보 구조', desc: 'IT 업무 ↔ 하네스 적용 2단 비교' },
      { title: '23p 보고서', desc: '개관 → 예시 → 이해 → 적용 → 전략' },
    ],
  },
  sections: [{ kind: 'block', title: 'Slides', desc: '보고서 23p 전체. 표지와 목차부터 AI 활용 개관, 업무별 예시, 하네스 엔지니어링 이해, AI 적용 방법, 도입 전략과 전망까지.', cols: 3, colsMo: 1, shots: slides }],
  colors: [
    { name: 'Primary', hex: '#1E5BE0' },
    { name: 'Deep Blue', hex: '#0F3A9E' },
    { name: 'Sky', hex: '#2BA4EE' },
    { name: 'Mint', hex: '#1FC8B0' },
    { name: 'Light', hex: '#F1F5FB' },
  ],
})
