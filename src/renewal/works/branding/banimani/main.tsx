// 바니마니 로고 & 브랜드 디자인 — 작업 상세 (Figma: Detail — brand/01 바니마니 로고 & 브랜드)
import { imagesOf, renderDetail, toolIcons } from '../../../detail/ProjectDetail'

const img = imagesOf('brand-banimani')

renderDetail({
  href: 'works/branding/banimani/',
  category: 'BRANDING & LOGO',
  title: ['바니마니', '로고 & 브랜드 디자인'],
  summary:
    '소규모 사업자를 위한 인사급여 SaaS 서비스 바니마니의 BI 디자인. 이니셜 b 심볼과 영문 · 국문 로고타입, 시그니처 조합, 컬러 · 타이포그래피까지 브랜드 가이드라인으로 정리했습니다.',
  tags: ['BI', '로고디자인', '브랜드가이드', '심볼'],
  info: { client: '(주)바니마니', role: 'BI · 로고 디자인', scope: '로고 · 브랜드 가이드라인', contribution: 100, tools: toolIcons('illustrator', 'photoshop', 'figma') },
  // 브랜드 소개 글까지 시안 한 장
  keyVisual: img('key-visual'),
  overview: {
    text: '계약부터 근태, 급여 계산과 신고까지 사장님과 직원 사이의 일을 하나로 잇는 서비스의 성격을 담아, 이름의 첫 글자 b를 하나의 선이 접히며 이어지는 형태로 표현했습니다. 둥글고 볼륨감 있는 형태로 친근함을, 굵은 산세리프 로고타입으로 신뢰감을 주고, 보라색 메인 컬러와 사용 규정을 가이드라인으로 정리해 앱 · 웹 · 인쇄물에 일관되게 적용할 수 있게 했습니다.',
    points: [
      { title: '이니셜 b 심볼', desc: '볼륨감 있는 접힌 형태' },
      { title: '국 · 영문 시그니처', desc: '가로형 · 세로형 · 심볼 단독' },
      { title: '브랜드 가이드라인', desc: '로고 · 컬러 · 타이포 · 아이콘' },
    ],
  },
  sections: [
    {
      kind: 'block',
      title: 'Logo System',
      desc: '심볼과 국 · 영문 로고, 컬러 · 화이트 버전.',
      shots: [{ image: img('logo-system') }],
      tone: '#FFFFFF',
    },
    // Applications: 스테이셔너리 · 사원증 / 스트랩 · 명함 / 로고 베이직 · 앱 아이콘
    {
      kind: 'mock',
      rows: [
        [img('app-1'), img('app-2')],
        [img('app-3'), img('app-4')],
        [img('app-5'), img('app-6')],
      ],
    },
  ],
  colors: [
    { name: 'Primary', hex: '#7037B0' },
    { name: 'Black', hex: '#111111' },
    { name: 'Dark', hex: '#333333' },
    { name: 'Light', hex: '#F1EBFA' },
    { name: 'Accent', hex: '#F5A623' },
  ],
  typeface: ['여기어때 잘난체 · yg-jalnan', 'Pretendard 프리텐다드'],
})
