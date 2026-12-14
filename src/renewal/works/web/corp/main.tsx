// 기업 반응형 홈페이지 디자인 · 퍼블리싱 — 작업 상세 (Figma: Detail — web/10 기업 반응형 홈페이지 디자인 · 퍼블리싱)
import { imagesOf, renderDetail, toolIcons } from '../../../detail/ProjectDetail'

const img = imagesOf('web-corp')

renderDetail({
  href: 'works/web/corp/',
  category: 'WEB DESIGN & PUBLISHING',
  title: ['기업 반응형 홈페이지', '디자인 · 퍼블리싱'],
  summary: '엠랩(Mlab)과 케이사인(KSIGN) 두 기업의 홈페이지를 디자인하고 퍼블리싱했습니다. 브랜드 성격에 맞춘 메인 비주얼과 회사소개 · 사업 · 홍보 서브 페이지를 PC · Tablet · MO 반응형으로 구현했습니다.',
  tags: ['기업홈페이지', '반응형웹', '웹디자인', '퍼블리싱'],
  info: { client: '엠랩 · 케이사인', role: '웹 디자인 · 퍼블리싱', scope: 'PC · Tablet · MO', contribution: 100, tools: toolIcons('html5', 'css3', 'javascript', 'vscode') },
  keyVisual: img('key-visual'),
  overview: {
    text: '기술 기업 두 곳의 브랜드 홈페이지입니다. 엠랩은 다크 톤의 파티클 비주얼로 기술력을, 케이사인은 도시 야경 비주얼과 레드 포인트로 보안 기업의 신뢰감을 표현했습니다. 두 사이트 모두 PC부터 모바일까지 반응형으로 퍼블리싱했습니다.',
    points: [
      { title: '2개 기업 사이트', desc: '엠랩 · 케이사인' },
      { title: '브랜드 비주얼', desc: '기업 성격에 맞춘 메인 비주얼' },
      { title: '반응형 퍼블리싱', desc: 'PC · Tablet · MO 대응' },
    ],
  },
  sections: [
    {
      kind: 'block',
      title: 'Projects',
      desc: '엠랩 · 케이사인 홈페이지 목업.',
      center: true,
      cols: 2,
      width: 1680,
      shots: [
        { label: '엠랩(Mlab) 반응형 홈페이지', image: img('card-1') },
        { label: '케이사인(KSIGN) 반응형 홈페이지', image: img('card-2') },
      ],
    },
  ],
  colors: [
    { name: 'Black', hex: '#111111' },
    { name: 'Grey', hex: '#6D6D72' },
    { name: 'Red', hex: '#D7282F' },
    { name: 'Navy', hex: '#2B3A4E' },
    { name: 'Light', hex: '#F4F4F4' },
  ],
})
