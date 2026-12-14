// 바니마니 반응형 웹앱 홈페이지 — 작업 상세 (Figma: Detail — web/08 바니마니 반응형 웹앱 홈페이지)
import { imagesOf, renderDetail, toolIcons } from '../../../detail/ProjectDetail'

const img = imagesOf('web-banimani')

renderDetail({
  href: 'works/web/banimani/',
  category: 'WEB DESIGN & PUBLISHING',
  title: ['바니마니', '반응형 웹앱 홈페이지'],
  summary: '소규모 사업장을 위한 인사급여 서비스 바니마니의 브랜드 홈페이지. 서비스 소개, 가격정책, 프로모션, FAQ까지 앱 다운로드로 이어지는 흐름을 PC · Tablet · MO 반응형으로 디자인하고 퍼블리싱했습니다.',
  tags: ['반응형웹앱', '웹디자인', '퍼블리싱', 'HR서비스'],
  info: { client: '(주)바니마니', role: '웹 디자인 · 퍼블리싱', scope: 'PC · Tablet · MO', contribution: 100, tools: toolIcons('html5', 'css3', 'javascript', 'vscode') },
  keyVisual: img('key-visual'),
  overview: {
    text: '사장님은 편리한 직원 관리를, 근로자는 정확한 근무 관리를 할 수 있는 인사급여 앱 바니마니의 홈페이지입니다. 앱의 브랜드 컬러와 3D 그래픽을 살려 서비스 소개부터 앱 다운로드까지 자연스럽게 이어지도록 반응형으로 설계했습니다.',
    points: [
      { title: '3개 해상도 대응', desc: 'PC · Tablet · MO 반응형' },
      { title: '브랜드 일관성', desc: '앱 · BI와 같은 컬러와 그래픽' },
      { title: '전환 중심 구성', desc: '앱 다운로드 · 무료체험 유도' },
    ],
  },
  sections: [
    { kind: 'mock', rows: [[img('mock')]] },
    {
      kind: 'block',
      title: 'Responsive',
      desc: 'PC · 태블릿 · 모바일 반응형 화면과 서비스 소개, 가격정책, 프로모션, FAQ 서브 페이지 구성.',
      shots: [{ image: img('responsive') }],
      width: 1440,
      tone: '#FFFFFF',
    },
  ],
  colors: [
    { name: 'Primary', hex: '#7037B0' },
    { name: 'Accent', hex: '#9668FF' },
    { name: 'Dark', hex: '#050408' },
    { name: 'Light', hex: '#F4EEFD' },
    { name: 'Text', hex: '#111111' },
  ],
})
