// 바니마니 인사급여관리앱 기획 · 디자인 — 작업 상세 (Figma: Detail — app/01 바니마니 인사급여관리앱)
import { imagesOf, renderDetail, toolIcons } from '../../../detail/ProjectDetail'

const img = imagesOf('app-banimani')

renderDetail({
  href: 'works/app/banimani/',
  category: 'APP PLANNING & DESIGN',
  title: ['바니마니', '인사급여관리앱 기획 · 디자인'],
  summary: '소규모 사업장을 위한 인사급여 앱 바니마니의 서비스 기획과 UX/UI 디자인. 전자근로계약, QR · GPS 출퇴근, 근태 관리, 급여 자동계산과 급여명세서까지 사장님과 근로자 화면을 각각 설계했습니다.',
  tags: ['앱기획', 'UXUI', '인사급여', '모바일앱'],
  info: { client: '(주)바니마니', role: '앱 기획 · UX/UI 디자인', scope: 'iOS · Android', contribution: 100, tools: toolIcons('figma', 'photoshop', 'illustrator') },
  keyVisual: img('key-visual'),
  overview: {
    text: '사장님은 편리한 직원 관리를, 근로자는 정확한 근무 관리를 할 수 있도록 근로계약부터 출퇴근, 근태, 급여명세서까지 한 앱에서 이어지는 흐름을 기획하고 디자인했습니다. 역할별로 홈과 메뉴를 나누고, 매일 쓰는 출퇴근 기능을 첫 화면 가장 앞에 배치했습니다.',
    points: [
      { title: '역할별 화면 설계', desc: '사장님 · 근로자 홈과 메뉴 분리' },
      { title: '빠른 출퇴근', desc: 'QR · GPS로 한 번에 출근 체크' },
      { title: '급여 자동계산', desc: '근태 → 급여대장 → 명세서' },
    ],
  },
  sections: [
    {
      kind: 'block',
      title: 'Screens',
      desc: '앱 메인과 주요 기능 화면.',
      center: true,
      cols: 2,
      width: 1680,
      shots: [
        { label: '메인 · 출퇴근 체크', image: img('card-1') },
        { label: 'QR 출근 · 근무내역 · 급여 · 위치 인증', image: img('card-2') },
      ],
    },
    { kind: 'mock', rows: [[img('mock-1')], [img('mock-2'), img('mock-3')]] },
  ],
  colors: [
    { name: 'Primary', hex: '#7037B0' },
    { name: 'Accent', hex: '#9668FF' },
    { name: 'Light', hex: '#EDE6F8' },
    { name: 'Gray', hex: '#F4F4F6' },
    { name: 'Text', hex: '#111111' },
  ],
})
