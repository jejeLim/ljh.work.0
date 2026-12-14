// SK브로드밴드 Cloud X User Portal 재구축 — 작업 상세 (Figma: Detail — web/03 SK브로드밴드 Cloud X User Portal)
import { imagesOf, renderDetail, toolIcons } from '../../../detail/ProjectDetail'

const img = imagesOf('web-skb')

renderDetail({
  href: 'works/web/skb/',
  category: 'WEB DESIGN & PUBLISHING',
  title: ['SK브로드밴드', 'Cloud X User Portal 재구축'],
  summary: '로그인, 개인 PC 현황, Cloud PC 신청 화면을 PC · 태블릿 · 모바일 세 가지 해상도에 맞춰 반응형으로 퍼블리싱한 Cloud PC 사용자 포털.',
  tags: ['반응형웹앱', '퍼블리싱', 'CloudPC'],
  info: { client: 'SK브로드밴드', role: '반응형 웹앱 퍼블리싱', scope: 'PC · Tablet · MO', contribution: 100, tools: toolIcons('html5', 'css3', 'javascript', 'vscode') },
  keyVisual: img('key-visual'),
  overview: {
    text: '로그인, 개인 PC 현황(대시보드), Cloud PC 신청 화면을 PC · 태블릿 · 모바일 세 가지 해상도에 맞춰 반응형으로 퍼블리싱했습니다. 보안상 개인 정보는 블러 처리했습니다.',
    points: [
      { title: '반응형 웹앱 퍼블리싱', desc: 'PC · 태블릿 · 모바일 세 해상도 대응' },
      { title: '3개 핵심 화면', desc: '로그인 · 개인 PC 현황 · Cloud PC 신청' },
      { title: '사용성 중심 재구축', desc: 'PC 상태와 실행 버튼을 한눈에 보이게 정리' },
    ],
  },
  sections: [
    {
      kind: 'block',
      title: 'Screens',
      desc: 'PC 3 · 태블릿 2 · 모바일 3 화면. 보안상 개인 정보는 블러 처리했습니다.',
      // PC · TABLET · MOBILE 묶음 (라벨까지 시안 그대로 한 장씩)
      shots: [{ image: img('pc') }, { image: img('tablet') }, { image: img('mobile'), width: 1120 }],
      tone: '#BFBCD1',
    },
  ],
  colors: [
    { name: 'Point', hex: '#3617CD' },
    { name: 'Point light', hex: '#CFD3F8' },
    { name: 'Card', hex: '#EEEEEE' },
    { name: 'Base', hex: '#FFFFFF' },
    { name: 'Text', hex: '#111111' },
  ],
})
