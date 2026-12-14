// 외교부 행정전자서명인증센터 — 작업 상세 (Figma: Detail — web/06 외교부 행정전자서명인증센터)
import { imagesOf, renderDetail, toolIcons } from '../../../detail/ProjectDetail'
import lock from '@/assets/renewal/icons/lock-blue.svg'

const img = imagesOf('web-mofa')

renderDetail({
  href: 'works/web/mofa/',
  category: 'WEB DESIGN & PUBLISHING',
  title: ['외교부', '행정전자서명인증센터'],
  summary:
    '외교부 행정전자서명(GPKI) 인증서 발급 · 관리 사이트. 메인과 인증서 발급, 자료실, 고객센터 화면을 PC · Tablet · MO 반응형으로 퍼블리싱했습니다.',
  tags: ['공공기관', '반응형', '퍼블리싱', '웹접근성'],
  info: {
    client: '외교부',
    role: '웹 접근성',
    scope: 'PC · Tablet · MO',
    contribution: 100,
    tools: toolIcons('html5', 'css3', 'javascript', 'vscode'),
  },
  // 보안상 비공개 안내가 들어간 시안 그대로
  keyVisual: img('key-visual'),
  secureKeyVisual: true,
  notice: {
    lines: [
      '외교부 행정전자서명인증센터는 공공기관 내부 시스템으로, 인증 정보와 내부 정책이 포함되어 있어',
      '실제 화면 대신 흐리게 처리한 구성만 보여드립니다.',
    ],
    icon: lock,
  },
  overview: {
    text: '행정전자서명 인증서를 발급하고 관리하는 공공기관 사이트입니다. 주요 서비스를 메인에서 아이콘 메뉴로 바로 찾을 수 있게 구성하고, 공지 · 자료실 게시판과 서브 페이지를 웹 접근성을 고려해 반응형으로 퍼블리싱했습니다.',
    points: [
      { title: '주요 서비스 메뉴', desc: '인증서 발급 · 관리를 아이콘으로 바로가기' },
      { title: '게시판 구성', desc: '공지사항 · 자료실을 메인에서 바로 확인' },
      { title: '반응형 퍼블리싱', desc: '공공기관 기준에 맞춘 마크업' },
    ],
  },
  sections: [
    {
      kind: 'block',
      title: 'Screens',
      desc: '메인과 서브 화면. 공공기관 내부 시스템으로 보안상 흐리게 처리했습니다.',
      shots: [{ image: img('screens') }],
      width: 1920,
      tone: '#F3F2F7',
      secure: true,
    },
  ],
  colors: [
    { name: 'Point', hex: '#1F5AA6' },
    { name: 'Sky', hex: '#4C9BE0' },
    { name: 'Navy', hex: '#1A2B4C' },
    { name: 'Light', hex: '#EEF3F9' },
    { name: 'Text', hex: '#111111' },
  ],
})
