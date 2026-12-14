// OpenManager 7.0 모니터링 솔루션 — 작업 상세 (Figma: Detail — web/07 OpenManager 7.0 모니터링 솔루션)
import { imagesOf, renderDetail, toolIcons } from '../../../detail/ProjectDetail'

const img = imagesOf('web-om')

renderDetail({
  href: 'works/web/om/',
  category: 'WEB DESIGN & PUBLISHING',
  title: ['OpenManager 7.0', '모니터링 솔루션'],
  summary: '대시보드, APM 서비스 맵, 서비스 요약 차트, 로그 화면까지 데이터가 많은 관제 화면을 다크 UI로 정리한 자사 모니터링 솔루션.',
  tags: ['다크테마', '대시보드', 'UI디자인', '퍼블리싱'],
  info: { client: '(주)아이엔소프트 (자사)', role: 'UI 디자인 · 퍼블리싱', scope: 'PC · Dark UI', contribution: 100, tools: toolIcons('figma', 'html5', 'css3', 'javascript') },
  keyVisual: img('key-visual'),
  overview: {
    text: '대시보드 목록과 상세, APM 서비스 맵, 서비스 요약 차트, 로그 화면까지 데이터가 많은 관제 화면을 다크 UI로 정리하고 퍼블리싱했습니다. 보안상 실제 정보는 모자이크 처리했습니다.',
    points: [
      { title: '다크 테마 관제 UI', desc: '장시간 모니터링에 맞춘 어두운 화면과 위계' },
      { title: '데이터 시각화', desc: '차트 · 서비스 맵 · 로그를 한 흐름으로 정리' },
      { title: '컴포넌트 기반 퍼블리싱', desc: '대시보드 · APM · 로그 화면 공통 구성요소화' },
    ],
  },
  sections: [
    {
      kind: 'block',
      title: 'Screens',
      desc: '대시보드 목록 · 대시보드 상세 · APM 서비스 맵 · 서비스 요약 · 로그 5개 화면. 보안상 실제 정보는 모자이크 처리했습니다.',
      shots: [
        { label: '01 대시보드 목록', image: img('screen-1') },
        { label: '02 대시보드 상세', image: img('screen-2') },
        { label: '03 APM 서비스 맵', image: img('screen-3') },
        { label: '04 서비스 요약', image: img('screen-4') },
        { label: '05 로그', image: img('screen-5') },
      ],
      width: 1440,
      tone: '#3A3845',
      dark: true,
    },
    { kind: 'mock', rows: [[img('mock-1')], [img('mock-2')]] },
  ],
  colors: [
    { name: 'Base', hex: '#101010' },
    { name: 'Surface', hex: '#181818' },
    { name: 'Card', hex: '#202020' },
    { name: 'Point', hex: '#0070E8' },
    { name: 'Text', hex: '#FFFFFF' },
  ],
})
