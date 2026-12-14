// (주)딥에이전시 홈페이지 반응형 퍼블리싱 — 작업 상세 (Figma: Detail — web/09 딥에이전시 홈페이지 반응형 퍼블리싱)
import { imagesOf, renderDetail, toolIcons } from '../../../detail/ProjectDetail'

const img = imagesOf('web-deep')

renderDetail({
  href: 'works/web/deep/',
  category: 'WEB DESIGN & PUBLISHING',
  title: ['(주)딥에이전시', '홈페이지 반응형 퍼블리싱'],
  summary: '영상 · 마케팅 에이전시의 다크 톤 브랜드 사이트를 PC · 태블릿 · 모바일 세 가지 해상도에 맞춰 반응형으로 퍼블리싱한 기업 홈페이지.',
  tags: ['반응형웹', '퍼블리싱', '다크톤'],
  site: 'https://www.deepagency.co.kr/',
  info: { client: '(주)딥에이전시', role: '반응형 웹 퍼블리싱', scope: 'PC · Tablet · MO', contribution: 100, tools: toolIcons('html5', 'css3', 'javascript', 'vscode') },
  keyVisual: img('key-visual'),
  overview: {
    text: '메인, 포트폴리오, 문의하기까지 영상 · 마케팅 에이전시의 다크 톤 브랜드 사이트를 세 가지 해상도에 맞춰 반응형으로 퍼블리싱했습니다.',
    points: [
      { title: '다크 톤 브랜드 사이트', desc: '영상 · 마케팅 에이전시의 분위기에 맞춘 어두운 화면' },
      { title: '3개 화면 퍼블리싱', desc: '메인 · 포트폴리오 · 문의하기' },
      { title: '반응형 퍼블리싱', desc: 'PC · Tablet · MO 세 해상도에 맞춘 구현' },
    ],
  },
  sections: [
    {
      kind: 'block',
      title: 'Main',
      desc: '메인 화면 전체. 히어로부터 세 가지 핵심 솔루션, 고객사까지.',
      shots: [{ image: img('main-1') }, { image: img('main-2') }],
      width: 1440,
      tone: '#2A2A2E',
      dark: true,
      stack: true,
    },
    { kind: 'mock', rows: [[img('mock-laptop')], [img('mock-phone'), img('mock-tablet')]] },
    {
      kind: 'block',
      title: 'Sub pages',
      desc: '포트폴리오, 문의하기 서브 화면.',
      cols: 2,
      shots: [
        { label: 'Portfolio', image: img('sub-1') },
        { label: 'Contact', image: img('sub-2') },
      ],
    },
  ],
  colors: [
    { name: 'Base', hex: '#141414' },
    { name: 'Surface', hex: '#1C1C1C' },
    { name: 'Point', hex: '#3B00D4' },
    { name: 'Sub text', hex: '#8A8A8A' },
    { name: 'Text', hex: '#FFFFFF' },
  ],
})
