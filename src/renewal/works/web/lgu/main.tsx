// LG U+ Sales All 상담 페이지 — 작업 상세 (Figma: Detail — web/02 LG U+ Sales All 상담 페이지)
import { imagesOf, renderDetail, toolIcons } from '../../../detail/ProjectDetail'
import lock from '@/assets/renewal/icons/lock-pink.svg'

const img = imagesOf('web-lgu')

renderDetail({
  href: 'works/web/lgu/',
  category: 'WEB DESIGN & PUBLISHING',
  title: ['LG U+', 'Sales All 상담 페이지'],
  summary: '판매점에서 고객 상담에 쓰는 홈 화면. 모바일 · 홈 · 가이드 카드형 메뉴와 공지 배너를 반응형 레이아웃으로 퍼블리싱했습니다.',
  tags: ['반응형', '퍼블리싱', '카드형UI'],
  info: {
    client: 'LG U+',
    role: '반응형 퍼블리싱',
    scope: 'PC · Tablet · MO',
    contribution: 100,
    tools: toolIcons('html5', 'css3', 'javascript', 'vscode'),
  },
  keyVisual: img('key-visual'),
  notice: {
    lines: [
      'LG U+ 판매점 전용 상담 시스템으로, 고객 정보와 내부 정책이 포함되어 있어',
      '실제 화면 대신 흐리게 처리한 구성만 보여드립니다.',
    ],
    icon: lock,
  },
  overview: {
    text: '판매점 상담 홈 화면을 반응형으로 퍼블리싱했습니다. 모바일 · 홈 · 가이드 카드형 메뉴와 공지 배너로 상담에 필요한 기능을 한 화면에 모았습니다. 판매점 전용 시스템이라 내부 화면은 보안상 공개하지 않습니다.',
    points: [
      { title: '카드형 메뉴', desc: '모바일 · 홈 · 가이드를 큰 카드로 구분' },
      { title: '공지 배너', desc: '중요 공지를 상단에 고정해 바로 확인' },
      { title: '반응형 퍼블리싱', desc: '판매점 태블릿 · PC 화면 대응' },
    ],
  },
  sections: [
    {
      kind: 'block',
      title: 'Screens',
      desc: '메인과 내부 상담 화면. 판매점 전용 시스템으로 보안상 흐리게 처리했습니다.',
      shots: [{ image: img('screens') }],
      width: 1920,
      tone: '#F6F2F3',
      secure: true,
    },
  ],
  colors: [
    { name: 'Point', hex: '#E6007E' },
    { name: 'Point light', hex: '#FCE6F2' },
    { name: 'Card', hex: '#F7F7F9' },
    { name: 'Base', hex: '#FFFFFF' },
    { name: 'Text', hex: '#111111' },
  ],
})
